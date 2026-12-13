const wisps = [
  { top: "5%", delay: "-91s", scale: 1 },
  { top: "24%", delay: "-30s", scale: 0.7 },
  { top: "54%", delay: "-118s", scale: 1 },
  { top: "63%", delay: "-55s", scale: 0.65 },
];

export default function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__day" />
      <div className="sky__night" />
      {wisps.map(({ top, delay, scale }) => (
        <div
          key={top}
          className="sky__wisp"
          style={{ top, animationDelay: delay, scale }}
        />
      ))}
      <div className="sky__banks" />
      <div className="sky__banks sky__banks--low" />
    </div>
  );
}
