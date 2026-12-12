"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import type { StaticImageData } from "next/image";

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
  const imageCount = quest.images.length;

  useEffect(() => {
    if (imageCount <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % imageCount);
    }, 2000);

    return () => clearInterval(interval);
  }, [imageCount]);

  return (
    <article className="quest-card">
      <div
        className="quest-card__visual"
        aria-label={`${quest.title} screenshots`}
        role="region"
      >
        {quest.images.map((image, idx) => (
          <Image
            key={idx}
            src={image}
            alt={
              idx === currentImageIndex
                ? `${quest.title} - Screenshot ${idx + 1}`
                : ""
            }
            fill
            className={`quest-card__image ${idx === currentImageIndex ? "opacity-100" : "opacity-0"}`}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ))}
        {imageCount > 1 && (
          <div
            className="quest-card__dots"
            role="tablist"
            aria-label="Screenshots"
          >
            {quest.images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className="quest-card__dot"
                role="tab"
                aria-label={`Show screenshot ${idx + 1}`}
                aria-selected={idx === currentImageIndex}
                onClick={() => setCurrentImageIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="quest-card__body">
        <div>
          <h3 className="quest-card__title">{quest.title}</h3>
          <p className="quest-card__description">{quest.description}</p>
        </div>

        <div className="quest-card__tech" aria-label="Technologies used">
          {quest.techStack.map((tech) => (
            <span key={tech}>• {tech}</span>
          ))}
        </div>

        <div className="quest-card__actions">
          {quest.demoLink && (
            <a
              href={quest.demoLink}
              aria-label={`Demo for ${quest.title}`}
              className="nes-btn is-success"
              target="_blank"
              rel="noreferrer"
            >
              Demo
            </a>
          )}
          {quest.githubLink && (
            <a
              href={quest.githubLink}
              aria-label={`Code for ${quest.title}`}
              className="nes-btn is-primary"
              target="_blank"
              rel="noreferrer"
            >
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
