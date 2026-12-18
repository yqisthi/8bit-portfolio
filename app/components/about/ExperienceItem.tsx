import Image from "next/image";
import type { StaticImageData } from "next/image";
import chevronIcon from "@/public/chevron.png";

export interface ExperienceItemProps {
  icon: StaticImageData;
  title: string;
  role: string;
  date: string;
  description: string;
  isLast?: boolean;
}

export default function ExperienceItem(props: ExperienceItemProps) {
  const heading = (
    <>
      <Image
        width={48}
        src={props.icon}
        alt=""
        className="experience-item__icon"
      />
      <span className="experience-item__title">
        {props.title}
        <span className="experience-item__meta">
          <span>{props.role}</span>
          <span className="experience-item__date">{props.date}</span>
        </span>
      </span>
    </>
  );
  const description = (
    <p className="experience-item__description">{props.description}</p>
  );

  return (
    <li className="experience-item">
      {!props.isLast && (
        <div className="experience-item__line" aria-hidden="true" />
      )}

      <div className="experience-item__static">
        <div className="experience-item__summary">{heading}</div>
        {description}
      </div>

      <details className="experience-item__details">
        <summary className="experience-item__summary">
          {heading}
          <Image
            src={chevronIcon}
            width={20}
            height={20}
            alt=""
            className="experience-item__chevron"
          />
        </summary>
        {description}
      </details>
    </li>
  );
}
