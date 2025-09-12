import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TypingAnimationProps {
  texts: string[];
  className?: string;
  speed?: number;
  'data-testid'?: string;
}

export default function TypingAnimation({ 
  texts, 
  className = "", 
  speed = 2000,
  'data-testid': dataTestId
}: TypingAnimationProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState(texts[0] || "");

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
    }, speed);

    return () => clearInterval(interval);
  }, [texts, speed]);

  useEffect(() => {
    setCurrentText(texts[currentTextIndex] || "");
  }, [currentTextIndex, texts]);

  return (
    <span 
      className={cn("typing-cursor", className)} 
      data-testid={dataTestId}
    >
      {currentText}
    </span>
  );
}
