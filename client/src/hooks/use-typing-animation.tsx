import { useState, useEffect } from "react";

export function useTypingAnimation(texts: string[], speed: number = 2000) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState(texts[0] || "");

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length);
    }, speed);

    return () => clearInterval(interval);
  }, [texts, speed]);

  useEffect(() => {
    setCurrentText(texts[currentIndex] || "");
  }, [currentIndex, texts]);

  return { currentText, currentIndex };
}
