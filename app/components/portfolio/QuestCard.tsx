"use client";
import { useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

export interface QuestProps {
  title: string;
  images: StaticImageData[];
  description: string;
  techStack: string[];
  demoLink?: string;
  githubLink?: string;
}

export default function QuestCard({ quest }: { quest: QuestProps }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (quest.images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % quest.images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [quest.images.length]);

  return (
    <div className="border-4 border-slate-800 bg-slate-50 shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
      <div className="relative w-full aspect-4/3 bg-slate-200 border-b-4 border-slate-800">
        {quest.images.map((image, idx) => (
          <Image
            key={idx}
            src={image}
            alt={`${quest.title} - Screenshot ${idx + 1}`}
            className={` absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              idx === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ))}
      </div>

      <div className="p-2 px-3 flex flex-col grow">
        <div className="mb-2">
          <h3 className="text-lg  font-bold text-slate-900 mb-1 font-title">
            {quest.title}
          </h3>
          <p className="text-lg tracking-tight text-slate-700 font-semibold">
            {quest.description}
          </p>
        </div>

        <div className="mb-4 font-title">
          <p className="text-sm font-bold mb-2">Technologies:</p>
          <div className="flex flex-wrap gap-2">
            {quest.techStack.map((tech, i) => (
              <span
                key={i}
                className="px-2 py-1 text-xs bg-slate-800 text-white border-2 border-slate-900"
              >
                • {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto font-title">
          {quest.demoLink && (
            <Link
              href={quest.demoLink}
              className="nes-btn is-success"
              target="_blank"
            >
              Demo
            </Link>
          )}
          {quest.githubLink && (
            <Link
              href={quest.githubLink}
              className="nes-btn is-primary"
              target="_blank"
            >
              Code
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
