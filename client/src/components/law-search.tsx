import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface SearchResult {
  law: {
    id: string;
    title: string;
    section: string;
    category: string;
    description: string;
  };
  explanation: string;
}

export default function LawSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [searchProgress, setSearchProgress] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const { toast } = useToast();

  const searchMutation = useMutation({
    mutationFn: async (query: string) => {
      setIsSearching(true);
      setSearchProgress(0);
      
      // Progress simulation
      const progressInterval = setInterval(() => {
        setSearchProgress(prev => Math.min(prev + Math.random() * 20, 85));
      }, 300);

      try {
        const response = await apiRequest("POST", "/api/laws/explain", { query });
        clearInterval(progressInterval);
        setSearchProgress(100);
        
        // Clear progress after brief delay
        setTimeout(() => {
          setIsSearching(false);
          setSearchProgress(0);
        }, 500);
        
        return response.json();
      } catch (error) {
        clearInterval(progressInterval);
        setIsSearching(false);
        setSearchProgress(0);
        throw error;
      }
    },
    onSuccess: (data) => {
      setSearchResult(data);
    },
    onError: (error) => {
      toast({
        title: "Search Error",
        description: error.message || "Failed to search laws",
        variant: "destructive",
      });
    },
  });

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Error",
        description: "Please enter a search query",
        variant: "destructive",
      });
      return;
    }
    
    searchMutation.mutate(searchQuery.trim());
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="max-w-2xl mx-auto mb-12">
      {/* Global Search */}
      <div className="relative">
        <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground"></i>
        <Input
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          className="w-full pl-12 pr-4 py-4 text-lg"
          placeholder="Search laws... (e.g., 'Article 21', 'Section 420', 'copyright')"
          data-testid="input-law-search"
        />
      </div>
      <div className="mt-4 text-center">
        <Button 
          onClick={handleSearch}
          disabled={searchMutation.isPending || isSearching}
          className="bg-primary text-primary-foreground px-6 py-2 hover:bg-primary/90"
          data-testid="button-explain-ai"
        >
          {isSearching ? (
            <>
              <i className="fas fa-magic animate-pulse mr-2"></i>
              AI Analyzing...
            </>
          ) : (
            <>
              <i className="fas fa-magic mr-2"></i>
              Explain with AI
            </>
          )}
        </Button>
      </div>

      {/* Loading Progress */}
      {isSearching && (
        <Card className="mt-8 fade-in">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <i className="fas fa-magic text-primary animate-pulse"></i>
              <span className="font-medium">AI Searching Legal Database...</span>
            </div>
            <Progress value={searchProgress} className="h-3 mb-2" />
            <p className="text-xs text-muted-foreground">
              {searchProgress < 30 ? "Searching legal database..." : 
               searchProgress < 70 ? "Analyzing relevant laws..." : 
               searchProgress < 100 ? "Generating explanation..." : "Complete!"}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Search Results */}
      {searchResult && !isSearching && (
        <Card className="mt-8 fade-in" data-testid="card-search-result">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
              <i className="fas fa-lightbulb text-primary mr-2"></i>
              AI Explanation
            </h3>
            {searchResult.law ? (
              <div className="bg-muted rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-foreground mb-2">
                  {searchResult.law.section} - {searchResult.law.title}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {searchResult.law.category} &gt; {searchResult.law.description}
                </p>
              </div>
            ) : (
              <div className="bg-muted rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-foreground mb-2">
                  General Legal Information
                </h4>
                <p className="text-muted-foreground text-sm">
                  No specific law found, but here's helpful information:
                </p>
              </div>
            )}
            <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-line">
              <strong>Quick Summary:</strong><br />{searchResult.explanation}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
