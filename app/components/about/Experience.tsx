import cloudwiseIcon from "@/public/cloudwise.svg";
import cimbIcon from "@/public/cimb.png";
import seaIcon from "@/public/sea.png";
import hausIcon from "@/public/haus.png";
import agromarinIcon from "@/public/agromarin.svg";
import collegeIcon from "@/public/college.png";
import ExperienceItem, { ExperienceItemProps } from "./ExperienceItem";

const experienceItems: ExperienceItemProps[] = [
  {
    title: "Cloudwise",
    role: "Delivery Engineer, International Business Group",
    icon: cloudwiseIcon,
    date: "Jul 2026 – Present",
    description:
      "Worked with clients to understand their IT needs and find solutions that fit their existing situations.",
  },
  {
    title: "CIMB Niaga",
    role: "Software Engineer",
    icon: cimbIcon,
    date: "Feb 2025 – Jul 2026",
    description:
      "Developed credit line products for loan services, building backend systems in Golang and frontend applications in Next.js.",
  },
  {
    title: "Sea Limited (Shopee)",
    role: "Software Engineer Trainee",
    icon: seaIcon,
    date: "Oct 2024 – Feb 2025",
    description:
      "Gained proficiency in building REST APIs with Golang and React frontends while applying clean architecture and best practice principles.",
  },
  {
    title: "haus!",
    role: "Software Engineer Intern",
    icon: hausIcon,
    date: "Feb 2023 – Jul 2024",
    description:
      "Developed internal HR and CRM systems using Odoo, built a company website in React, and experimented with Django and Golang on the backend.",
  },
  {
    title: "PT Rekayasa Agromarin Indonesia",
    role: "Android Developer Intern",
    icon: agromarinIcon,
    date: "Aug 2022 – Dec 2022",
    description:
      "Worked on an Android app in Kotlin to monitor water quality using readings from Arduino sensors.",
  },
  {
    title: "Diponegoro University",
    role: "B.Sc. in Computer Science",
    icon: collegeIcon,
    date: "Oct 2020 – Jun 2024",
    description:
      "Computer Science graduate with a focus on machine learning for the final thesis and hands-on experience in Android development through an internship.",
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
