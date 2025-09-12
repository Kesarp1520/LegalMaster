// Document processing utilities
import * as mammoth from "mammoth";

export async function processDocument(file: Express.Multer.File): Promise<string> {
  const { buffer, mimetype, originalname } = file;
  
  try {
    // Handle text files
    if (mimetype === 'text/plain') {
      return buffer.toString('utf-8');
    }
    
    // Handle PDF files
    if (mimetype === 'application/pdf') {
      // Dynamically import pdf-parse to avoid initialization issues
      const pdfParse = (await import('pdf-parse')).default;
      const pdfData = await pdfParse(buffer);
      return pdfData.text;
    }
    
    // Handle Word documents (.docx)
    if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || 
        originalname.toLowerCase().endsWith('.docx')) {
      const result = await mammoth.extractRawText({ buffer });
      return result.value;
    }
    
    // Handle older Word documents (.doc) - not supported by mammoth
    if (mimetype === 'application/msword' || 
        originalname.toLowerCase().endsWith('.doc')) {
      throw new Error("Legacy .doc files are not supported. Please convert to .docx format or use text input.");
    }
    
    // Return error for unsupported file types
    throw new Error(`Unsupported file type: ${mimetype}. Please use PDF, DOCX, or text files.`);
    
  } catch (error) {
    console.error('Document processing error:', error);
    throw new Error(`Failed to process document: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
