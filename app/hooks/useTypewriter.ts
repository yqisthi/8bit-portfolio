import { useEffect, useRef, useState } from 'react';

export function useTypewriter(texts: string[], speed = 40) {
  const [output, setOutput] = useState<string[]>(() => texts.map(() => ''));

  const textIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // reset
    setOutput(texts.map(() => ''));
    textIndexRef.current = 0;
    charIndexRef.current = 0;

    const type = () => {
      const textIndex = textIndexRef.current;
      const charIndex = charIndexRef.current;
      const currentText = texts[textIndex];

      if (!currentText) return;

      setOutput((prev) => {
        const next = [...prev];
        next[textIndex] += currentText[charIndex];
        return next;
      });

      charIndexRef.current++;

      // move to next text
      if (charIndexRef.current >= currentText.length) {
        textIndexRef.current++;
        charIndexRef.current = 0;
      }

      if (texts[textIndexRef.current]) {
        timeoutRef.current = setTimeout(type, speed);
      }
    };

    timeoutRef.current = setTimeout(type, speed);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [texts, speed]);

  return output;
}
