import { useEffect, useMemo, useState } from 'react';

export function useTypewriter(words: string[], speed = 90, pause = 1300): string {
  const safeWords = useMemo(() => words.filter((word) => word.trim().length > 0), [words]);
  const [wordIndex, setWordIndex] = useState(0);
  const [letterIndex, setLetterIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (safeWords.length === 0) {
      return;
    }

    const currentWord = safeWords[wordIndex] ?? safeWords[0];
    const isWordComplete = letterIndex === currentWord.length;
    const isWordCleared = letterIndex === 0;
    const delay = isWordComplete && !isDeleting ? pause : speed;

    const timeout = window.setTimeout(() => {
      if (isWordComplete && !isDeleting) {
        setIsDeleting(true);
        return;
      }

      if (isWordCleared && isDeleting) {
        setIsDeleting(false);
        setWordIndex((index) => (index + 1) % safeWords.length);
        return;
      }

      setLetterIndex((index) => index + (isDeleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [isDeleting, letterIndex, pause, safeWords, speed, wordIndex]);

  if (safeWords.length === 0) {
    return '';
  }

  return (safeWords[wordIndex] ?? safeWords[0]).slice(0, letterIndex);
}
