const speeds = ['cloud--slow', 'cloud--medium', 'cloud--fast'] as const;

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function pick<T>(arr: readonly T[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateClouds(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    top: rand(5, 40), // % vertical position
    scale: rand(0.45, 1), // size variety
    delay: -rand(0, 120), // start anywhere in animation
    speed: pick(speeds),
    hideOnMobile: Math.random() > 0.6,
  }));
}

export default function Clouds() {
  const clouds = generateClouds(8);

  return (
    <div className="absolute inset-0 overflow-hidden z-0">
      {clouds.map((cloud) => (
        <div
          key={cloud.id}
          className={`cloud ${cloud.speed} ${
            cloud.hideOnMobile ? 'hidden md:block' : ''
          }`}
          style={{
            top: `${cloud.top}%`,
            animationDelay: `${cloud.delay}s`,
          }}
        >
          <div style={{ transform: `scale(${cloud.scale})` }}>
            <div className="cloud-8bit" />
          </div>
        </div>
      ))}
    </div>
  );
}
