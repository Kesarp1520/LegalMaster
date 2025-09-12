import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface TooltipState {
  visible: boolean;
  content: string;
  x: number;
  y: number;
}

export default function TooltipWrapper({ children }: { children: React.ReactNode }) {
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    content: "",
    x: 0,
    y: 0,
  });
  const containerRef = useRef<HTMLDivElement>(null);

  const explainJargonMutation = useMutation({
    mutationFn: async ({ text, context }: { text: string; context?: string }) => {
      const response = await apiRequest("POST", "/api/explain-jargon", { text, context });
      return response.json();
    },
    onSuccess: (data) => {
      setTooltip(prev => ({ ...prev, content: data.explanation }));
    },
    onError: () => {
      setTooltip(prev => ({ ...prev, content: "Failed to load explanation" }));
    },
  });

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      
      if (target.classList.contains('highlight-key') || 
          target.classList.contains('highlight-risk') || 
          target.classList.contains('highlight-obligation')) {
        
        const rect = target.getBoundingClientRect();
        const text = target.textContent || "";
        const context = target.closest('div')?.textContent || "";
        
        setTooltip({
          visible: true,
          content: "Loading explanation...",
          x: rect.left,
          y: rect.bottom + 10,
        });
        
        explainJargonMutation.mutate({ text, context });
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
          setTooltip(prev => ({ ...prev, visible: false }));
        }, 5000);
      } else {
        // Click outside, hide tooltip
        setTooltip(prev => ({ ...prev, visible: false }));
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [explainJargonMutation]);

  return (
    <div ref={containerRef} className="relative">
      {children}
      
      {tooltip.visible && (
        <div 
          className="fixed bg-popover text-popover-foreground p-3 rounded-lg shadow-lg border border-border max-w-xs z-50 animate-fade-in"
          style={{ 
            left: `${tooltip.x}px`, 
            top: `${tooltip.y}px`,
          }}
          data-testid="tooltip-jargon-explanation"
        >
          <div className="text-sm">{tooltip.content}</div>
        </div>
      )}
    </div>
  );
}
