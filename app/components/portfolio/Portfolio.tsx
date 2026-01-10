import QuestsCarousel, { QuestProps } from "./QuestGrid";
import hausWebImage from "@/public/portfolio/haus-web.webp";
import project2Image from "@/public/character.png";

const quests: QuestProps[] = [
  {
    title: "Haus Web Profile",
    image: hausWebImage,
    description:
      "Developed Haus Indonesia website using React and tailwind with responsive and user friendly experience",
    techStack: ["React.js", "tailwind"],
    demoLink: "https://haus.co.id",
  },
  // Add more quests...
];

export default function Portfolio() {
  return <QuestsCarousel quests={quests} />;
}
