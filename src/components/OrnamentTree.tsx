const ROWS = [2, 3, 4, 5, 6, 7]; // ornament slots per row, apex to base
const ORNAMENT_COLORS = ["red", "gold", "cream"] as const;

const SLOT_TOP_Y = 92;
const SLOT_BASE_Y = 204;
const SLOT_ROW_GAP = (SLOT_BASE_Y - SLOT_TOP_Y) / (ROWS.length - 1);
const APEX_X = 120;
const SLOT_BASE_HALF_WIDTH = 68;
const SLOT_MIN_HALF_WIDTH = 10;

type Slot = { x: number; y: number; color: (typeof ORNAMENT_COLORS)[number] };

function buildSlots(): Slot[] {
  const slots: Slot[] = [];
  ROWS.forEach((count, rowIndex) => {
    const y = SLOT_TOP_Y + rowIndex * SLOT_ROW_GAP;
    const halfWidth =
      SLOT_MIN_HALF_WIDTH +
      (SLOT_BASE_HALF_WIDTH * rowIndex) / (ROWS.length - 1);
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const x = APEX_X - halfWidth + t * halfWidth * 2;
      slots.push({
        x,
        y,
        color: ORNAMENT_COLORS[(rowIndex + i) % ORNAMENT_COLORS.length],
      });
    }
  });
  return slots;
}

const SLOTS = buildSlots();

// A gently concave pine silhouette with a scalloped bottom edge.
function tierPath(
  apexX: number,
  apexY: number,
  baseY: number,
  halfWidth: number,
  bumps: number
) {
  const leftX = apexX - halfWidth;
  const rightX = apexX + halfWidth;
  const midY = apexY + (baseY - apexY) * 0.62;

  let d = `M ${apexX} ${apexY} Q ${apexX - halfWidth * 0.55} ${midY} ${leftX} ${baseY}`;

  const seg = (rightX - leftX) / bumps;
  for (let i = 0; i < bumps; i++) {
    const x1 = leftX + (i + 1) * seg;
    const midX = leftX + (i + 0.5) * seg;
    d += ` Q ${midX} ${baseY + 7} ${x1} ${baseY}`;
  }

  d += ` Q ${apexX + halfWidth * 0.55} ${midY} ${apexX} ${apexY} Z`;
  return d;
}

function starPath(cx: number, cy: number, rOuter: number, rInner: number) {
  const points: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ") + " Z";
}

const TIERS = [
  { apexX: 120, apexY: 48, baseY: 100, halfWidth: 36, bumps: 3 },
  { apexX: 120, apexY: 86, baseY: 152, halfWidth: 56, bumps: 4 },
  { apexX: 120, apexY: 132, baseY: 212, halfWidth: 84, bumps: 5 },
];

export default function OrnamentTree({ count }: { count: number }) {
  const filled = Math.min(count, SLOTS.length);
  const overflow = count - SLOTS.length;

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 240 262" width="220" height="240" aria-hidden="true">
        <defs>
          <linearGradient id="treeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a7a4d" />
            <stop offset="100%" stopColor="#0e3824" />
          </linearGradient>
          <linearGradient id="trunkGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8a5a30" />
            <stop offset="55%" stopColor="#6b4423" />
            <stop offset="100%" stopColor="#4d2f17" />
          </linearGradient>
          <radialGradient id="starGrad" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#fff6d8" />
            <stop offset="55%" stopColor="#ffd84d" />
            <stop offset="100%" stopColor="#d4af37" />
          </radialGradient>
          <radialGradient id="ballRed" cx="35%" cy="28%" r="78%">
            <stop offset="0%" stopColor="#ff8a7a" />
            <stop offset="45%" stopColor="#d8453a" />
            <stop offset="100%" stopColor="#7a1f16" />
          </radialGradient>
          <radialGradient id="ballGold" cx="35%" cy="28%" r="78%">
            <stop offset="0%" stopColor="#fff3c4" />
            <stop offset="45%" stopColor="#e8c158" />
            <stop offset="100%" stopColor="#93741c" />
          </radialGradient>
          <radialGradient id="ballCream" cx="35%" cy="28%" r="78%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#f3f1e7" />
            <stop offset="100%" stopColor="#bdb6a0" />
          </radialGradient>
          <filter
            id="treeShadow"
            x="-30%"
            y="-10%"
            width="160%"
            height="140%"
          >
            <feDropShadow
              dx="0"
              dy="5"
              stdDeviation="5"
              floodColor="#000"
              floodOpacity="0.35"
            />
          </filter>
          <filter id="glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="120" cy="246" rx="52" ry="7" fill="#000" opacity="0.28" />

        <g filter="url(#treeShadow)">
          <rect
            x="103"
            y="212"
            width="34"
            height="30"
            rx="5"
            fill="url(#trunkGrad)"
          />
          {TIERS.map((tier, i) => (
            <path
              key={i}
              d={tierPath(
                tier.apexX,
                tier.apexY,
                tier.baseY,
                tier.halfWidth,
                tier.bumps
              )}
              fill="url(#treeGrad)"
              stroke="#0a2e1c"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          ))}
          <path
            d={starPath(120, 36, 15, 6.5)}
            fill="url(#starGrad)"
            stroke="#a9811f"
            strokeWidth="0.75"
            filter="url(#glow)"
          />
        </g>

        {SLOTS.map((slot, i) =>
          i < filled ? (
            <g key={i}>
              <line
                x1={slot.x}
                y1={slot.y - 13}
                x2={slot.x}
                y2={slot.y - 7}
                stroke="#e8d9a0"
                strokeWidth="1"
              />
              <circle
                cx={slot.x}
                cy={slot.y}
                r={7.5}
                fill={`url(#ball${
                  slot.color === "red"
                    ? "Red"
                    : slot.color === "gold"
                    ? "Gold"
                    : "Cream"
                })`}
                stroke="#00000055"
                strokeWidth="0.5"
              />
              <ellipse
                cx={slot.x - 2.5}
                cy={slot.y - 2.5}
                rx="2"
                ry="1.2"
                fill="#ffffff"
                opacity="0.75"
              />
            </g>
          ) : (
            <circle
              key={i}
              cx={slot.x}
              cy={slot.y}
              r={5.5}
              fill="none"
              stroke="#f3f1e7"
              strokeOpacity={0.18}
              strokeDasharray="1.5 2.5"
            />
          )
        )}
      </svg>
      {overflow > 0 && (
        <p className="-mt-2 text-xs text-accent-gold">+{overflow}개 더</p>
      )}
    </div>
  );
}
