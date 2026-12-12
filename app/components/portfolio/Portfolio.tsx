import type { QuestProps } from "./QuestCard";
import QuestCard from "./QuestCard";
import hausWebImage from "@/public/portfolio/haus-web.webp";
import pharmaseaImage from "@/public/portfolio/pharmasea.webp";
import pharmaseaImage2 from "@/public/portfolio/pharmasea-2.webp";
import kjabbImage from "@/public/portfolio/kjabb-mobile.webp";
import kjabbImage2 from "@/public/portfolio/kjabb-mobile-2.webp";
import pclImage from "@/public/portfolio/pcl-mobile.webp";

const quests: QuestProps[] = [
  {
    title: "Personal Credit Line",
    images: [pclImage],
    description:
      "Mobile WebView loan application with collateral, fully configurable content by admin portal.",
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
    images: [pharmaseaImage, pharmaseaImage2],
    description:
      "Drugstore e-commerce with admin portal for Group Project. Optimized algorithm for finding best product, shipping, and pricing.",
    techStack: ["React.js", "tailwind", "Golang", "Redis"],
    githubLink: "https://github.com/yqisthi/drugstore",
  },
  {
    title: "Pond Monitor",
    images: [kjabbImage, kjabbImage2],
    description:
      "Real-time water quality monitoring system with Android interface, Arduino-based sensors, and PHP API for data transmission.",
    techStack: ["Kotlin", "C++", "PHP"],
    githubLink:
      "https://github.com/Kedaireka-Informatika-Jepara/KJABB-Monitoring-Android",
  },
];

export default function Portfolio() {
  return (
    <section className="quest-board">
      <h2 className="section-title title-green">Quests completed</h2>

      <div className="quest-grid">
        {quests.map((quest) => (
          <QuestCard quest={quest} key={quest.title} />
        ))}
      </div>
    </section>
  );
}
