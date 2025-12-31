import Image from 'next/image';
import cloud1 from '@/public/cloud-1.png';
import cloud2 from '@/public/cloud-2.png';

const clouds = Array.from({ length: 6 });

export default function CloudsMid() {
  return (
    <div className="absolute overflow-hidden inset-0 z-20 pointer-events-none">
      {clouds.map((_, i) => (
        <div
          key={i}
          className="cloud cloud--medium"
          style={{
            top: `${15 + Math.random() * 25}%`,
            opacity: 0.6,
            transform: `scale(${0.6 + Math.random() * 0.4})`,
            animationDelay: `${-Math.random() * 100}s`,
          }}
        >
          <Image src={Math.random() > 0.5 ? cloud1 : cloud2} alt="" />
        </div>
      ))}
    </div>
  );
}
