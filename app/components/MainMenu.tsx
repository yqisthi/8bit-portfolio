"use client";

import Link from "next/link";
import { cn } from "../util";

const menus = [
  {
    href: "#profile",
    child: "Profile",
    classname: "is-primary",
  },
  {
    href: "#quest",
    child: "Quest",
    classname: "is-success",
  },
  {
    href: "#contact",
    child: "Contact",
    classname: "is-warning",
  },
];

export default function MainMenu() {
  return (
    <div className="flex flex-col items-center w-full my-auto translate-y-30 md:translate-y-10 pb-20">
      <div className="pixel-game-title text-3xl sm:text-4xl md:text-6xl text-center leading-14 md:leading-24">
        <h1>The Yusuf</h1>
        <h1>Adventures</h1>
      </div>

      <div className="w-full flex flex-col items-center gap-5 mt-16">
        {menus.map((menu) => (
          <Link
            key={menu.href}
            href={menu.href}
            className={cn("nes-large-btn nes-btn", menu.classname)}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector(menu.href)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
          >
            {menu.child}
          </Link>
        ))}
      </div>
    </div>
  );
}
