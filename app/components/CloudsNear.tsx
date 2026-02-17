import Image from "next/image";
import cloud1 from "@/public/cloud-1.png";
import cloud2 from "@/public/cloud-2.png";

const clouds = Array.from({ length: 3 });

export default function CloudsNear() {
  return (
    <div className="absolute overflow-hidden inset-0 z-30 pointer-events-none ">
      {clouds.map((_, i) => (
        <div
          key={i}
          className={`cloud cloud--fast ${i > 2 ? "hidden md:block" : ""}`}
          style={{
            top: `${25 + Math.random() * 20}vh`,
            opacity: 0.8,
            transform: `scale(${1 + Math.random() * 0.6})`,
            animationDelay: `${-Math.random() * 60}s`,
          }}
        >
          <Image src={Math.random() > 0.5 ? cloud1 : cloud2} alt="" />
        </div>
      ))}
    </div>
  );
}
