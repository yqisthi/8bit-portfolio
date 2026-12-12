import Image from "next/image";
import cloud1 from "@/public/cloud-1.png";
import cloud2 from "@/public/cloud-2.png";

const clouds = [
  { top: 18, opacity: 0.45, scale: 0.75, delay: -18, image: cloud2 },
  { top: 28, opacity: 0.38, scale: 0.85, delay: -64, image: cloud1 },
  { top: 39, opacity: 0.48, scale: 0.68, delay: -40, image: cloud2 },
  { top: 47, opacity: 0.35, scale: 0.8, delay: -90, image: cloud1 },
  { top: 55, opacity: 0.42, scale: 0.72, delay: -112, image: cloud2 },
];

export default function CloudsMid() {
  return (
    <div className="absolute overflow-hidden inset-0 z-20 pointer-events-none">
      {clouds.map((cloud, i) => (
        <div
          key={i}
          className={`cloud cloud--medium ${i > 2 ? "hidden md:block" : ""}`}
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
