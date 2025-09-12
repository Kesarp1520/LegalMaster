import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDocumentSchema } from "@shared/schema";
import { simplifyDocument, explainJargon, simplifyLaw, searchAndExplainLaw } from "./services/gemini";
import { processDocument } from "./services/documentProcessor";
import multer from "multer";

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Document simplification endpoints
  app.post("/api/documents/simplify", async (req, res) => {
    try {
      const { title, text, userId } = req.body;
      
      if (!text) {
        return res.status(400).json({ message: "Text is required" });
      }

      // Create document record
      const document = await storage.createDocument({
        title: title || "Untitled Document",
        originalText: text,
        userId: userId || null,
      });

      // Simplify with Gemini AI
      const simplificationResult = await simplifyDocument(text);
      
      // Update document with results
      const updatedDocument = await storage.updateDocumentSimplification(
        document.id,
        simplificationResult.simplifiedText,
        simplificationResult.highlights
      );

      res.json(updatedDocument);
    } catch (error) {
      console.error("Error simplifying document:", error);
      res.status(500).json({ message: "Failed to simplify document" });
    }
  });

  app.post("/api/documents/upload", upload.single('document'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const { userId } = req.body;
      const extractedText = await processDocument(req.file);
      
      // Create document record
      const document = await storage.createDocument({
        title: req.file.originalname,
        originalText: extractedText,
        userId: userId || null,
      });

      // Simplify with Gemini AI
      const simplificationResult = await simplifyDocument(extractedText);
      
      // Update document with results
      const updatedDocument = await storage.updateDocumentSimplification(
        document.id,
        simplificationResult.simplifiedText,
        simplificationResult.highlights
      );

      res.json(updatedDocument);
    } catch (error) {
      console.error("Error processing uploaded document:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to process uploaded document";
      const isUnsupported = errorMessage.includes('not supported') || errorMessage.includes('Unsupported');
      res.status(isUnsupported ? 415 : 500).json({ message: errorMessage });
    }
  });

  // Jargon explanation endpoint
  app.post("/api/explain-jargon", async (req, res) => {
    try {
      const { text, context } = req.body;
      
      if (!text) {
        return res.status(400).json({ message: "Text is required" });
      }

      const explanation = await explainJargon(text, context);
      res.json({ explanation });
    } catch (error) {
      console.error("Error explaining jargon:", error);
      res.status(500).json({ message: "Failed to explain jargon" });
    }
  });

  // Laws endpoints
  app.get("/api/laws", async (req, res) => {
    try {
      const { category } = req.query;
      
      let laws;
      if (category) {
        laws = await storage.getLawsByCategory(category as string);
      } else {
        laws = await storage.getAllLaws();
      }
      
      res.json(laws);
    } catch (error) {
      console.error("Error fetching laws:", error);
      res.status(500).json({ message: "Failed to fetch laws" });
    }
  });

  app.get("/api/laws/search", async (req, res) => {
    try {
      const { q } = req.query;
      
      if (!q) {
        return res.status(400).json({ message: "Query is required" });
      }

      const searchResults = await storage.searchLaws(q as string);
      res.json(searchResults);
    } catch (error) {
      console.error("Error searching laws:", error);
      res.status(500).json({ message: "Failed to search laws" });
    }
  });

  app.post("/api/laws/explain", async (req, res) => {
    try {
      const { query } = req.body;
      
      if (!query) {
        return res.status(400).json({ message: "Query is required" });
      }

      const result = await searchAndExplainLaw(query);
      res.json(result);
    } catch (error) {
      console.error("Error explaining law:", error);
      res.status(500).json({ message: "Failed to explain law" });
    }
  });

  app.post("/api/laws/:id/simplify", async (req, res) => {
    try {
      const { id } = req.params;
      const law = await storage.getAllLaws().then(laws => laws.find(l => l.id === id));
      
      if (!law) {
        return res.status(404).json({ message: "Law not found" });
      }

      const simplifiedExplanation = await simplifyLaw(law);
      const updatedLaw = await storage.updateLawSimplification(id, simplifiedExplanation);
      
      res.json(updatedLaw);
    } catch (error) {
      console.error("Error simplifying law:", error);
      res.status(500).json({ message: "Failed to simplify law" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
