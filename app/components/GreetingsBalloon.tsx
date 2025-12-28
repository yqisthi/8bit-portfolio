'use client';

import { useMemo } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';

export default function GreetingsBalloon() {
  const texts = useMemo(
    () => [
      'Greetings, traveler!',
      "I'm Yusuf, a full-stack developer who mainly work with JavaScript and Golang.",
      'Feel free to explore my world.',
    ],
    []
  );
  const greeting = useTypewriter(texts);

  return (
    <div className="nes-balloon  w-full md:h-45 p-4! from-left">
      <div>
        <h2 className="font-bold text-base sm:text-lg">{greeting[0]}</h2>
        <p className="mb-2!">{greeting[1]}</p>
        <p className="">{greeting[2]}</p>
      </div>
    </div>
  );
}
