import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Progress } from "@/components/ui/progress";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ChevronDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Law } from "@shared/schema";

const CATEGORIES = [
  {
    id: "constitutional",
    name: "Constitutional Law",
    icon: "fas fa-landmark",
    description: "Fundamental rights and constitutional provisions",
    defaultOpen: true,
  },
  {
    id: "criminal",
    name: "Criminal Law", 
    icon: "fas fa-gavel",
    description: "Criminal offenses and penalties",
    defaultOpen: false,
  },
  {
    id: "corporate",
    name: "Corporate Law",
    icon: "fas fa-building", 
    description: "Business and corporate regulations",
    defaultOpen: false,
  },
];

export default function LawCategories() {
  const [openCategories, setOpenCategories] = useState<Set<string>>(
    new Set(CATEGORIES.filter(cat => cat.defaultOpen).map(cat => cat.id))
  );
  const [loadingProgress, setLoadingProgress] = useState<Record<string, number>>({});
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: laws = [] } = useQuery<Law[]>({
    queryKey: ["/api/laws"],
  });

  const simplifyLawMutation = useMutation({
    mutationFn: async (lawId: string) => {
      // Start progress simulation
      setLoadingProgress(prev => ({ ...prev, [lawId]: 0 }));
      
      const progressInterval = setInterval(() => {
        setLoadingProgress(prev => ({
          ...prev,
          [lawId]: Math.min((prev[lawId] || 0) + Math.random() * 15, 85)
        }));
      }, 300);

      try {
        const response = await apiRequest("POST", `/api/laws/${lawId}/simplify`);
        clearInterval(progressInterval);
        setLoadingProgress(prev => ({ ...prev, [lawId]: 100 }));
        
        // Clear progress after brief delay
        setTimeout(() => {
          setLoadingProgress(prev => {
            const { [lawId]: _, ...rest } = prev;
            return rest;
          });
        }, 500);
        
        return response.json();
      } catch (error) {
        clearInterval(progressInterval);
        setLoadingProgress(prev => {
          const { [lawId]: _, ...rest } = prev;
          return rest;
        });
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/laws"] });
      toast({
        title: "Law Simplified",
        description: "The law has been simplified using AI.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to simplify law",
        variant: "destructive",
      });
    },
  });

  const toggleCategory = (categoryId: string) => {
    setOpenCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  const getLawsByCategory = (categoryName: string) => {
    return laws.filter(law => law.category === categoryName);
  };

  const handleSimplifyLaw = (lawId: string) => {
    simplifyLawMutation.mutate(lawId);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {CATEGORIES.map((category) => {
        const categoryLaws = getLawsByCategory(category.name);
        const isOpen = openCategories.has(category.id);
        
        return (
          <Card key={category.id} className="overflow-hidden" data-testid={`card-category-${category.id}`}>
            <Collapsible open={isOpen} onOpenChange={() => toggleCategory(category.id)}>
              <CollapsibleTrigger asChild>
                <div className="p-6 border-b border-border cursor-pointer hover:bg-accent/50 transition-colors">
                  <h3 className="text-xl font-semibold text-foreground flex items-center justify-between">
                    <span className="flex items-center">
                      <i className={`${category.icon} text-primary mr-3`}></i>
                      {category.name}
                    </span>
                    <ChevronDown 
                      className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </h3>
                  <p className="text-muted-foreground mt-2">{category.description}</p>
                </div>
              </CollapsibleTrigger>
              
              <CollapsibleContent>
                <CardContent className="p-4 space-y-3">
                  {categoryLaws.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">No laws found in this category</p>
                  ) : (
                    categoryLaws.map((law) => (
                      <div 
                        key={law.id} 
                        className="border border-border rounded-lg p-4 hover:bg-accent transition-colors"
                        data-testid={`item-law-${law.id}`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground">
                              {law.section} - {law.title}
                            </h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              {law.description}
                            </p>
                            {loadingProgress[law.id] !== undefined && (
                              <div className="mt-3 p-3 bg-muted rounded border">
                                <div className="flex items-center gap-2 mb-2">
                                  <i className="fas fa-magic text-primary"></i>
                                  <span className="text-sm font-medium">Generating AI Explanation...</span>
                                </div>
                                <Progress value={loadingProgress[law.id]} className="h-2" />
                                <p className="text-xs text-muted-foreground mt-1">
                                  {loadingProgress[law.id] < 30 ? "Analyzing legal text..." : 
                                   loadingProgress[law.id] < 70 ? "Simplifying language..." : 
                                   loadingProgress[law.id] < 100 ? "Formatting explanation..." : "Complete!"}
                                </p>
                              </div>
                            )}
                            {law.simplifiedExplanation && loadingProgress[law.id] === undefined && (
                              <div className="mt-3 p-3 bg-muted rounded border">
                                <p className="text-sm text-muted-foreground whitespace-pre-line">
                                  <strong>AI Explanation:</strong><br />{law.simplifiedExplanation}
                                </p>
                              </div>
                            )}
                          </div>
                          <Button 
                            onClick={() => handleSimplifyLaw(law.id)}
                            disabled={simplifyLawMutation.isPending || loadingProgress[law.id] !== undefined}
                            variant={law.simplifiedExplanation ? "secondary" : "default"}
                            size="sm"
                            className="ml-4"
                            data-testid={`button-simplify-${law.id}`}
                          >
                            {loadingProgress[law.id] !== undefined ? (
                              <>
                                <i className="fas fa-magic animate-pulse mr-1"></i>
                                AI Working...
                              </>
                            ) : law.simplifiedExplanation ? (
                              "Re-Simplify"
                            ) : (
                              "Simplify"
                            )}
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        );
      })}
    </div>
  );
}
