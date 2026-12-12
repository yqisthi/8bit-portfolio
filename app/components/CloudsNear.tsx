import Image from "next/image";
import cloud1 from "@/public/cloud-1.png";
import cloud2 from "@/public/cloud-2.png";

const clouds = [
  { top: 33, opacity: 0.7, scale: 1.1, delay: -16, image: cloud1 },
  { top: 45, opacity: 0.62, scale: 1.35, delay: -46, image: cloud2 },
  { top: 58, opacity: 0.72, scale: 1.15, delay: -74, image: cloud1 },
];

export default function CloudsNear() {
  return (
    <div className="absolute overflow-hidden inset-0 z-30 pointer-events-none ">
      {clouds.map((cloud, i) => (
        <div
          key={i}
          className={`cloud cloud--fast ${i > 2 ? "hidden md:block" : ""}`}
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
