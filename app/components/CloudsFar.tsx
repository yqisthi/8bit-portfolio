import Image from "next/image";
import cloud1 from "@/public/cloud-1.png";
import cloud2 from "@/public/cloud-2.png";

const clouds = [
  { top: 5, opacity: 0.25, scale: 0.52, delay: -28, image: cloud1 },
  { top: 12, opacity: 0.2, scale: 0.62, delay: -76, image: cloud2 },
  { top: 22, opacity: 0.28, scale: 0.48, delay: -104, image: cloud1 },
  { top: 30, opacity: 0.2, scale: 0.58, delay: -52, image: cloud2 },
  { top: 38, opacity: 0.25, scale: 0.5, delay: -92, image: cloud1 },
];

export default function CloudsFar() {
  return (
    <div className="absolute overflow-hidden inset-0 z-10 pointer-events-none">
      {clouds.map((cloud, i) => (
        <div
          key={i}
          className={`cloud cloud--slow ${i > 3 ? "hidden md:block" : ""}`}
          style={{
            top: `${cloud.top}vh`,
            opacity: cloud.opacity,
            transform: `scale(${cloud.scale})`,
            animationDelay: `${cloud.delay}s`,
          }}
        >
          <Image src={cloud.image} alt="" />
        </div>
      ))}
    </div>
  );
}
