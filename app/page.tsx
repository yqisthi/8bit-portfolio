"use client"

import Image from "next/image";
import useTypewriter from "./hooks/useTypewriter";
import characterIcon from "@/public/character.png"


export default function Home() {
  const greeting = useTypewriter("Greetings, traveler!");

  return (
    <div className="flex min-h-screen items-center justify-center  bg-zinc-50 font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32  sm:items-start">
        <div className="flex w-full ">
          <div className="flex flex-col mt-3">
            <a href="" className="nes-badge w-40! h-37.75!">
              <span className="is-dark bg-white! ">
                <Image src={characterIcon} alt={""} />
              </span>
            </a>
            <h1 className="nes-btn mt-4!">Yusuf</h1>
          </div>
          <div className="nes-balloon from-left w-xl h-fit">
            <div>
              <h2 className="font-bold text-lg">{greeting}</h2>
              <p className="mb-2!">I'm Yusuf, a full-stack developer who mainly work with JavaScript and Golang.</p>
              <p className="">Feel free to explore my world.</p>
            </div>
          </div>
        </div>
      </main >
    </div >
  );
}
