import cimbIcon from "@/public/cimb.png";
import seaIcon from "@/public/sea.png";
import hausIcon from "@/public/haus.png";
import collegeIcon from "@/public/college.png";
import ExperienceItem, { ExperienceItemProps } from "./ExperienceItem";

const experienceItems: ExperienceItemProps[] = [
  {
    title: "CIMB Niaga",
    icon: cimbIcon,
    date: "2025—NOW",
    description:
      "Developed credit line products for loan services, building backend systems in Golang and frontend applications in Next.js.",
  },
  {
    title: "Sea (Shopee)",
    icon: seaIcon,
    date: "2024—2025",
    description:
      "Gained proficiency in building REST APIs with Golang and React frontends while applying clean architecture and best practice principles.",
  },
  {
    title: "haus!",
    icon: hausIcon,
    date: "2023—2024",
    description:
      "Developed internal HR and CRM systems using Odoo, built React profile website, and experimenting backend using django and Golang.",
  },
  {
    title: "Diponegoro University",
    icon: collegeIcon,
    date: "2020—2024",
    description:
      "Computer Science graduate specializing in machine learning for thesis and Android development from internship experience.",
  },
];

export default function Experience() {
  return (
    <section className="experience-section" aria-labelledby="experience-title">
      <h3 className="subsection-heading" id="experience-title">
        Experience progression
      </h3>
      <ol className="experience-list">
        {experienceItems.map((item, index) => (
          <ExperienceItem
            {...item}
            isLast={index === experienceItems.length - 1}
            key={item.title}
          />
        ))}
      </ol>
    </section>
  );
}
