import Image from "next/image";
import cloud1 from "@/public/cloud-1.png";
import cloud2 from "@/public/cloud-2.png";

const clouds = Array.from({ length: 5 });

export default function CloudsFar() {
  return (
    <div className="absolute overflow-hidden inset-0 z-10 pointer-events-none">
      {clouds.map((_, i) => (
        <div
          key={i}
          className={`cloud cloud--slow ${i > 3 ? "hidden md:block" : ""}`}
          style={{
            top: `${-5 + Math.random() * 25}vh`,
            opacity: 0.3,
            transform: `scale(${0.4 + Math.random() * 0.3})`,
            animationDelay: `${-Math.random() * 120}s`,
          }}
        >
          <Image src={Math.random() > 0.5 ? cloud1 : cloud2} alt="" />
        </div>
      ))}
    </div>
  );
}
