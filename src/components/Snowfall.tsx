const FLAKE_COUNT = 36;

function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export default function Snowfall() {
  const flakes = Array.from({ length: FLAKE_COUNT }, (_, i) => {
    const left = pseudoRandom(i * 1.7) * 100;
    const size = 3 + pseudoRandom(i * 3.1) * 5;
    const fallDuration = 10 + pseudoRandom(i * 5.3) * 14;
    const swayDuration = 3 + pseudoRandom(i * 7.9) * 4;
    const delay = -pseudoRandom(i * 2.3) * 20;
    const opacity = 0.25 + pseudoRandom(i * 4.1) * 0.45;
    return { left, size, fallDuration, swayDuration, delay, opacity };
  });

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.fallDuration}s, ${f.swayDuration}s`,
            animationDelay: `${f.delay}s, ${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
