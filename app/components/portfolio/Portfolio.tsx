"use client";
import Image from "next/image";
import swordsIcon from "@/public/swords.png";
import { QuestProps } from "./QuestCard";
import QuestCard from "./QuestCard";
import hausWebImage from "@/public/portfolio/haus-web.webp";
import pharmaseaImage from "@/public/portfolio/pharmasea.webp";
import kjabbImage from "@/public/portfolio/kjabb-mobile.webp";
import pclImage from "@/public/portfolio/pcl-mobile.webp";

const quests: QuestProps[] = [
  {
    title: "Personal Credit Line",
    images: [pclImage],
    description:
      "Mobile WebView loan application with collateral, fully configurable by admin portal.",
    techStack: ["Next.js", "Golang", "Redis", "kafka", "Airflow", "GrowthBook"],
    demoLink:
      "https://play.google.com/store/apps/details?id=id.co.cimbniaga.mobile.android&hl=id&pli=1",
  },
  {
    title: "Haus Web Profile",
    images: [hausWebImage],
    description:
      "Developed Haus Indonesia website using React and Tailwind. Fully responsive and user-friendly experience.",
    techStack: ["React.js", "tailwind"],
    demoLink: "https://haus.co.id",
  },
  {
    title: "Pharmasea",
    images: [pharmaseaImage],
    description:
      "Drugstore e-commerce with admin portal for Group Project. Optimized algorithm for finding best product, shipping, and pricing.",
    techStack: ["React.js", "tailwind", "Golang", "Redis"],
    githubLink: "https://github.com/yqisthi/drugstore",
  },
  {
    title: "Pond Monitor",
    images: [kjabbImage],
    description:
      "Real-time water quality monitoring system with Android interface, Arduino-based sensors, and PHP API for data transmission.",
    techStack: ["Kotlin", "C++", "PHP"],
    githubLink:
      "https://github.com/Kedaireka-Informatika-Jepara/KJABB-Monitoring-Android",
  },
];

export default function Portfolio() {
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
