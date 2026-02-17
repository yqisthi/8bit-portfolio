"use client";
import { cn } from "@/app/util";
import Image, { StaticImageData } from "next/image";
import { useState } from "react";
import chevronIcon from "@/public/chevron.png";

export interface ExperienceItemProps {
  icon: StaticImageData;
  title: string;
  date: string;
  description: string;
  isLast?: boolean;
}

export default function ExperienceItem(props: ExperienceItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li className="relative mb-6 sm:mb-0 sm:mt-2">
      {!props.isLast && (
        <div className="absolute left-6 top-0 -bottom-9 w-0.5 bg-slate-500"></div>
      )}

      <div
        className="z-10 flex items-center gap-2 relative cursor-pointer sm:cursor-default "
        onClick={() => setIsOpen(!isOpen)}
      >
        <Image width={48} src={props.icon} alt={""} />
        <div className="text-base sm:text-lg flex-1 font-title">
          {props.title}
          <span className="hidden sm:inline-block text-base">
            &nbsp;| {props.date}
          </span>
          <div className="text-xs mt-1 text-slate-500 sm:hidden">
            ({props.date})
          </div>
        </div>
        <Image
          src={chevronIcon}
          width={20}
          height={20}
          alt=""
          className={cn(
            "sm:hidden transition-transform",
            isOpen ? "-rotate-90" : "rotate-90",
          )}
        />
      </div>

      <div
        className={cn(
          "text-base sm:xl text-slate-700 font-semibold ml-14 sm:block mt-1 sm:mt-0",
          isOpen ? "block" : "hidden",
        )}
      >
        {props.description}
      </div>
    </li>
  );
}
