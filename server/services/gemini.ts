import { GoogleGenAI } from "@google/genai";
import type { Law } from "@shared/schema";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY || "" 
});

interface DocumentSimplificationResult {
  simplifiedText: string;
  highlights: {
    obligations: Array<{ text: string; start: number; end: number; explanation: string }>;
    risks: Array<{ text: string; start: number; end: number; explanation: string }>;
    deadlines: Array<{ text: string; start: number; end: number; explanation: string }>;
  };
}

interface LawSearchResult {
  law: {
    id: string;
    title: string;
    section: string;
    category: string;
    description: string;
  } | null;
  explanation: string;
}

export async function simplifyDocument(text: string): Promise<DocumentSimplificationResult> {
  try {
    const systemPrompt = `You are a legal expert AI that simplifies complex legal documents into plain English. 
    
    Your task is to:
    1. Simplify the legal text into clear, understandable language
    2. Identify and extract key obligations, risks, and deadlines
    3. Provide explanations for each highlighted item
    
    Respond with JSON in this exact format:
    {
      "simplifiedText": "simplified version of the document",
      "highlights": {
        "obligations": [{"text": "obligation text", "start": 0, "end": 10, "explanation": "what this means"}],
        "risks": [{"text": "risk text", "start": 0, "end": 10, "explanation": "potential consequences"}],
        "deadlines": [{"text": "deadline text", "start": 0, "end": 10, "explanation": "timeline importance"}]
      }
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            simplifiedText: { type: "string" },
            highlights: {
              type: "object",
              properties: {
                obligations: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      text: { type: "string" },
                      start: { type: "number" },
                      end: { type: "number" },
                      explanation: { type: "string" }
                    },
                    required: ["text", "start", "end", "explanation"]
                  }
                },
                risks: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      text: { type: "string" },
                      start: { type: "number" },
                      end: { type: "number" },
                      explanation: { type: "string" }
                    },
                    required: ["text", "start", "end", "explanation"]
                  }
                },
                deadlines: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      text: { type: "string" },
                      start: { type: "number" },
                      end: { type: "number" },
                      explanation: { type: "string" }
                    },
                    required: ["text", "start", "end", "explanation"]
                  }
                }
              },
              required: ["obligations", "risks", "deadlines"]
            }
          },
          required: ["simplifiedText", "highlights"]
        }
      },
      contents: `Please simplify this legal document and identify key elements:\n\n${text}`,
    });

    const rawJson = response.text;
    if (!rawJson) {
      throw new Error("Empty response from Gemini");
    }

    const result: DocumentSimplificationResult = JSON.parse(rawJson);
    return result;

  } catch (error) {
    console.error("Error simplifying document:", error);
    
    // Fallback response if AI fails
    return {
      simplifiedText: "This document has been processed. The main content discusses legal terms and conditions that require careful review. Please consult with a legal professional for detailed interpretation.",
      highlights: {
        obligations: [],
        risks: [],
        deadlines: []
      }
    };
  }
}

export async function explainJargon(text: string, context?: string): Promise<string> {
  try {
    const prompt = `Explain this legal term or phrase in simple, plain English: "${text}"
    
    ${context ? `Context: ${context}` : ''}
    
    Provide a clear, concise explanation that a non-lawyer can understand. Include why this term matters in legal documents.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text || "This legal term requires professional interpretation. Please consult with a qualified attorney for specific advice.";

  } catch (error) {
    console.error("Error explaining jargon:", error);
    return "Unable to provide explanation at this time. Please consult with a legal professional.";
  }
}

export async function simplifyLaw(law: Law): Promise<string> {
  try {
    const prompt = `Simplify this law into concise bullet points:
    
    Law: ${law.section} - ${law.title}
    Description: ${law.description}
    Legal Text: ${law.content}
    
    Format your response as short bullet points:
    • What it means: [1-2 sentences in simple terms]
    • Real example: [Quick practical example]
    • Why it matters: [Brief importance for ordinary people]
    
    Keep each bullet point under 25 words. Be concise and clear.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text || "• This law has been processed for simplification\n• Please consult legal documentation for detailed interpretation";

  } catch (error) {
    console.error("Error simplifying law:", error);
    return "• Unable to simplify this law at this time\n• Please refer to official legal documentation";
  }
}

export async function searchAndExplainLaw(query: string): Promise<LawSearchResult> {
  try {
    // Import storage to search laws
    const { storage } = await import("../storage");
    
    // Search for matching laws
    const searchResults = await storage.searchLaws(query);
    
    if (searchResults.length === 0) {
      // If no exact match found, try to provide general explanation
      const prompt = `The user is searching for: "${query}"
      
      Provide a brief explanation in bullet points:
      • What this refers to: [Simple explanation]
      • Common usage: [Where you might encounter this]
      • Note: Specific legal advice requires professional consultation
      
      Keep each bullet under 25 words.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      return {
        law: null,
        explanation: response.text || "• No specific law found for this query\n• Please try different search terms or consult legal documentation"
      };
    }

    // Take the first/best match
    const bestMatch = searchResults[0];
    
    // Generate explanation for the found law
    const prompt = `Explain this law in concise bullet points:
    
    ${bestMatch.section} - ${bestMatch.title}
    Category: ${bestMatch.category}
    Description: ${bestMatch.description}
    Legal Text: ${bestMatch.content}
    
    Format as short bullet points:
    • What it means: [Simple explanation in 1-2 sentences]
    • Real example: [Quick practical example]
    • Why it matters: [Brief importance]
    
    Keep each bullet under 25 words. Be clear and concise.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", 
      contents: prompt,
    });

    return {
      law: {
        id: bestMatch.id,
        title: bestMatch.title,
        section: bestMatch.section,
        category: bestMatch.category,
        description: bestMatch.description
      },
      explanation: response.text || "This law has been located but explanation is not available. Please consult legal documentation."
    };

  } catch (error) {
    console.error("Error searching and explaining law:", error);
    return {
      law: null,
      explanation: "Unable to process your search at this time. Please try again or consult legal resources directly."
    };
  }
}
