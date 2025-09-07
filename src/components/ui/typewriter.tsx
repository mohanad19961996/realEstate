import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  onlyFirstTime?: boolean; // New prop to control first-time only behavior
}

export const Typewriter: React.FC<TypewriterProps> = ({
  text,
  speed = 50,
  delay = 0,
  className = '',
  onlyFirstTime = false
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [hasRunBefore, setHasRunBefore] = useState(false);

  // Check if typewriter has run before (first-time visit check)
  useEffect(() => {
    if (onlyFirstTime) {
      const hasRun = localStorage.getItem('typewriter-has-run');
      if (hasRun === 'true') {
        setHasRunBefore(true);
        setDisplayText(text); // Show full text immediately
        setCurrentIndex(text.length);
      }
    }
  }, [text, onlyFirstTime]);

  // Reset when text changes (only if not first-time mode or hasn't run before)
  useEffect(() => {
    if (!onlyFirstTime || !hasRunBefore) {
      setDisplayText('');
      setCurrentIndex(0);
      setIsStarted(false);
    }
  }, [text, onlyFirstTime, hasRunBefore]);

  useEffect(() => {
    if (hasRunBefore && onlyFirstTime) return; // Don't start if already run and first-time only

    const timer = setTimeout(() => {
      setIsStarted(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, text, hasRunBefore, onlyFirstTime]);

  useEffect(() => {
    if (!isStarted || (hasRunBefore && onlyFirstTime)) return;

    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    } else if (currentIndex >= text.length && onlyFirstTime) {
      // Mark as run in localStorage when completed
      localStorage.setItem('typewriter-has-run', 'true');
    }
  }, [currentIndex, text, speed, isStarted, hasRunBefore, onlyFirstTime]);

  return (
    <span className={className}>
      {displayText}
      {currentIndex < text.length && !hasRunBefore && (
        <span className="animate-pulse border-r-2 border-primary ml-1"></span>
      )}
    </span>
  );
};