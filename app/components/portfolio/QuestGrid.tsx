"use client";
import Image, { StaticImageData } from "next/image";
import swordsIcon from "@/public/swords.png";
import { useRouter } from "next/navigation";
import Link from "next/link";

export interface QuestProps {
  title: string;
  image: StaticImageData | string;
  description: string;
  techStack: string[];
  demoLink?: string;
  githubLink?: string;
}

interface QuestsGridProps {
  quests: QuestProps[];
}

export default function QuestsGrid({ quests }: QuestsGridProps) {
  const router = useRouter();
  return (
    <section className="w-full max-w-6xl mx-auto px-2 sm:px-4 py-4 sm:py-8">
      {/* Header */}
      <div className="text-center mb-8 flex w-full justify-center items-center gap-2">
        <Image
          src={swordsIcon}
          alt={""}
          width={40}
          height={40}
          className="w-12 sm:w-16"
        />
        <div className="text-xl sm:text-2xl text-green-600 font-bold">
          QUESTS COMPLETED
        </div>
        <Image
          src={swordsIcon}
          alt={""}
          width={40}
          height={40}
          className="w-12 sm:w-16"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quests.map((quest, index) => (
          <div
            key={index}
            className="border-4 border-slate-800 bg-slate-50 shadow-lg  is-rounded overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="relative w-full h-60 sm:h-96  border-slate-700 overflow-hidden bg-slate-200">
              <Image
                src={quest.image}
                alt={quest.title}
                fill
                className="object-top object-cover"
              />
            </div>

            <div className="p-2 px-3">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-slate-900">
                  {quest.title}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed line-clamp-5">
                  {quest.description}
                </p>
              </div>

              {/* Tech Stack */}
              <div className="mb-4">
                <p className="text-sm font-extrabold mb-2">Technologies:</p>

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

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2">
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
        ))}
      </div>
    </section>
  );
}
