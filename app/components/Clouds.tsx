import Image from 'next/image';
import cloudImg1 from '@/public/cloud-1.png';
import cloudImg2 from '@/public/cloud-2.png';

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function generateClouds(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const depth = Math.random(); // 0 (far) → 1 (near)

    return {
      id: i,
      depth,
      top: 10 + depth * 35, // closer clouds are lower
      scale: 0.4 + depth * 0.8, // far = small, near = big
      opacity: 0.3 + depth * 0.6, // far = faint
      speed:
        depth < 0.33
          ? 'cloud--slow'
          : depth < 0.66
          ? 'cloud--medium'
          : 'cloud--fast',
      delay: -rand(0, 120),
      image: Math.random() > 0.5 ? cloudImg1 : cloudImg2,
      hideOnMobile: depth < 0.3, // hide far clouds on mobile
    };
  });
}
export default function Clouds() {
  const clouds = generateClouds(10);

  return (
    <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
      {clouds.map((cloud) => (
        <div
          key={cloud.id}
          className={`cloud ${cloud.speed} ${
            cloud.hideOnMobile ? 'hidden md:block' : ''
          }`}
          style={{
            top: `${cloud.top}%`,
            animationDelay: `${cloud.delay}s`,
            opacity: cloud.opacity,
            transform: `scale(${cloud.scale})`,
          }}
        >
          <Image src={cloud.image} alt="" draggable={false} priority={false} />
        </div>
      ))}
    </div>
  );
}
