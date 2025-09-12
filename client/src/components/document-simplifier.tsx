import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import TooltipWrapper from "@/components/ui/tooltip-wrapper";
import type { Document } from "@shared/schema";

export default function DocumentSimplifier() {
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [simplifiedDocument, setSimplifiedDocument] = useState<Document | null>(null);
  const { toast } = useToast();

  const simplifyTextMutation = useMutation({
    mutationFn: async (data: { text: string; title: string }) => {
      const response = await apiRequest("POST", "/api/documents/simplify", data);
      return response.json();
    },
    onSuccess: (data) => {
      setSimplifiedDocument(data);
      toast({
        title: "Document Simplified",
        description: "Your document has been successfully simplified using AI.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to simplify document",
        variant: "destructive",
      });
    },
  });

  const uploadDocumentMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('document', file);
      
      const response = await fetch("/api/documents/upload", {
        method: "POST",
        body: formData,
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to upload document");
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      setSimplifiedDocument(data);
      toast({
        title: "Document Processed",
        description: "Your uploaded document has been successfully processed and simplified.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to process uploaded document",
        variant: "destructive",
      });
    },
  });

  const handleTextSubmit = () => {
    if (!text.trim()) {
      toast({
        title: "Error",
        description: "Please enter some text to simplify",
        variant: "destructive",
      });
      return;
    }
    
    simplifyTextMutation.mutate({
      text: text.trim(),
      title: "Text Document",
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      uploadDocumentMutation.mutate(selectedFile);
    }
  };

  const renderHighlightedText = (text: string, highlights: any) => {
    if (!highlights) return text;
    
    let result = text;
    let offset = 0;
    
    // Process all highlights and add spans
    ['obligations', 'risks', 'deadlines'].forEach(type => {
      if (highlights[type]) {
        highlights[type].forEach((highlight: any) => {
          const className = type === 'obligations' ? 'highlight-obligation' : 
                          type === 'risks' ? 'highlight-risk' : 'highlight-key';
          
          const before = result.substring(0, highlight.start + offset);
          const highlighted = result.substring(highlight.start + offset, highlight.end + offset);
          const after = result.substring(highlight.end + offset);
          
          const span = `<span class="${className}" data-tooltip="${highlight.explanation || 'Click for explanation'}">${highlighted}</span>`;
          result = before + span + after;
          offset += span.length - highlighted.length;
        });
      }
    });
    
    return result;
  };

  const isLoading = simplifyTextMutation.isPending || uploadDocumentMutation.isPending;

  return (
    <section id="simplifier" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full border border-border bg-secondary/50 backdrop-blur-sm shadow-sm mb-6">
            <i className="fas fa-file-text text-primary mr-2 text-sm"></i>
            <span className="text-sm font-medium text-muted-foreground">AI Document Analysis</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Document Simplifier</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Upload your legal documents and get instant plain-English summaries with highlighted key points. 
            Transform complex legal language into clear, actionable insights.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Upload Area */}
          <div className="space-y-8">
            <div 
              className="border-2 border-dashed border-border rounded-xl p-10 text-center hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 cursor-pointer group" 
              onClick={() => document.getElementById('fileInput')?.click()}
              data-testid="area-file-upload"
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <i className="fas fa-cloud-upload-alt text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Upload Document</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">Drop your PDF or Word document here, or click to browse. Supports .pdf, .docx, and .txt files.</p>
              </div>
              <Input 
                type="file" 
                id="fileInput" 
                className="hidden" 
                accept=".pdf,.doc,.docx,.txt" 
                onChange={handleFileUpload}
                data-testid="input-file"
              />
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
                data-testid="button-choose-file"
              >
                <i className="fas fa-folder-open mr-2"></i>
                Choose File
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 py-2 bg-background text-muted-foreground rounded-full border border-border">OR</span>
              </div>
            </div>

            {/* Text Input Area */}
            <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
              <label className="block text-lg font-semibold text-foreground mb-4">Paste Legal Text</label>
              <Textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full h-40 resize-none rounded-lg border-border focus:border-primary transition-colors duration-200"
                placeholder="Paste your legal document text here for instant AI analysis..."
                data-testid="textarea-document-text"
              />
              <Button 
                onClick={handleTextSubmit}
                disabled={isLoading}
                className="w-full mt-6 bg-primary text-primary-foreground py-4 text-lg font-semibold hover:bg-primary/90 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center"
                data-testid="button-simplify-ai"
              >
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner animate-spin mr-3"></i>
                    Processing with AI...
                  </>
                ) : (
                  <>
                    <i className="fas fa-magic mr-3"></i>
                    Simplify with AI
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Results Area */}
          <div className="space-y-8">
            {isLoading && (
              <Card className="fade-in border-primary/20 bg-primary/5" data-testid="card-loading">
                <CardContent className="p-10 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                    <i className="fas fa-spinner animate-spin text-2xl text-primary"></i>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Analyzing Document</h3>
                  <p className="text-muted-foreground">Our AI is processing your document and extracting key insights...</p>
                </CardContent>
              </Card>
            )}

            {simplifiedDocument && !isLoading && (
              <div className="fade-in space-y-6" data-testid="card-results">
                <Card className="border-primary/20 shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                        <i className="fas fa-lightbulb text-primary text-xl"></i>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">Simplified Summary</h3>
                        <p className="text-sm text-muted-foreground">AI-powered plain English analysis</p>
                      </div>
                    </div>
                    <div className="prose prose-lg max-w-none text-foreground leading-relaxed">
                      <TooltipWrapper>
                        <div 
                          dangerouslySetInnerHTML={{
                            __html: renderHighlightedText(
                              simplifiedDocument.simplifiedText || "Document processed successfully.",
                              simplifiedDocument.highlights
                            )
                          }}
                        />
                      </TooltipWrapper>
                    </div>
                  </CardContent>
                </Card>

                {simplifiedDocument.highlights && (
                  <Card className="border-amber-200 bg-amber-50/50 dark:bg-amber-950/20 dark:border-amber-900">
                    <CardContent className="p-8">
                      <div className="flex items-center mb-6">
                        <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/50 rounded-lg flex items-center justify-center mr-4">
                          <i className="fas fa-exclamation-triangle text-amber-600 dark:text-amber-400 text-xl"></i>
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold text-foreground">Key Highlights</h4>
                          <p className="text-sm text-muted-foreground">Important elements identified in your document</p>
                        </div>
                      </div>
                      <div className="grid gap-4">
                        {simplifiedDocument.highlights.deadlines?.length > 0 && (
                          <div className="flex items-center p-4 bg-amber-100/50 dark:bg-amber-900/20 rounded-lg">
                            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center mr-4">
                              <i className="fas fa-clock text-white"></i>
                            </div>
                            <div>
                              <span className="font-semibold text-foreground">Deadlines</span>
                              <p className="text-sm text-muted-foreground">
                                {simplifiedDocument.highlights.deadlines.length} important deadline{simplifiedDocument.highlights.deadlines.length > 1 ? 's' : ''} found
                              </p>
                            </div>
                          </div>
                        )}
                        {simplifiedDocument.highlights.risks?.length > 0 && (
                          <div className="flex items-center p-4 bg-red-100/50 dark:bg-red-900/20 rounded-lg">
                            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center mr-4">
                              <i className="fas fa-exclamation-triangle text-white"></i>
                            </div>
                            <div>
                              <span className="font-semibold text-foreground">Risks</span>
                              <p className="text-sm text-muted-foreground">
                                {simplifiedDocument.highlights.risks.length} potential risk{simplifiedDocument.highlights.risks.length > 1 ? 's' : ''} identified
                              </p>
                            </div>
                          </div>
                        )}
                        {simplifiedDocument.highlights.obligations?.length > 0 && (
                          <div className="flex items-center p-4 bg-blue-100/50 dark:bg-blue-900/20 rounded-lg">
                            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                              <i className="fas fa-handshake text-white"></i>
                            </div>
                            <div>
                              <span className="font-semibold text-foreground">Obligations</span>
                              <p className="text-sm text-muted-foreground">
                                {simplifiedDocument.highlights.obligations.length} key obligation{simplifiedDocument.highlights.obligations.length > 1 ? 's' : ''} found
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
