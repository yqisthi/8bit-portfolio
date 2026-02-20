"use client";

import Image from "next/image";
import arrowIcon from "@/public/arrow.png";
import Link from "next/link";

export default function ContinueArrow() {
  return (
    <Link
      href="#profile"
      className="[@media(min-height:700px)]:block hidden"
      onClick={(e) => {
        e.preventDefault();
        document.querySelector("#profile")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }}
    >
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-[#92cc41]  nes-pointer animate-bounce">
        <h2 className="text-lg font-bold whitespace-nowrap">Enter Journey!</h2>
        <Image width={48} src={arrowIcon} alt={""} />
      </div>
    </Link>
  );
}
