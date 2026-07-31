'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TypingEffectProps {
  words: string[];
  delay?: number;
}

export default function TypingEffect({ words, delay = 2000 }: TypingEffectProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const type = () => {
      const current = words[currentWordIndex];
      const fullText = current;

      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText.length === 0) {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setIsPaused(true);
          timeout = setTimeout(() => setIsPaused(false), 500);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText.length === fullText.length) {
          setIsPaused(true);
          timeout = setTimeout(() => {
            setIsDeleting(true);
            setIsPaused(false);
          }, delay);
        }
      }
    };

    if (!isPaused) {
      timeout = setTimeout(type, 50);
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWordIndex, words, delay, isPaused]);

  return (
    <span className="inline-flex items-center">
      {currentText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-[2px] h-7 ml-1 bg-primary-accent"
      />
    </span>
  );
}