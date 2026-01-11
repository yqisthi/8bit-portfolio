"use client";
import Image from "next/image";
import swordsIcon from "@/public/swords.png";
import { QuestProps } from "./QuestCard";
import QuestCard from "./QuestCard";

interface QuestsGridProps {
  quests: QuestProps[];
}

export default function QuestsGrid({ quests }: QuestsGridProps) {
  return (
    <section className="w-full max-w-6xl mx-auto px-2 sm:px-4 py-4 sm:py-8">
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
          <QuestCard quest={quest} key={index} />
        ))}
      </div>
    </section>
  );
}
