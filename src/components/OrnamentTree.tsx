const ROWS = [2, 3, 4, 5, 6, 7]; // ornament slots per tier, apex to base
const COLORS = ["#c0392b", "#d4af37", "#f3f1e7"];

const TOP_Y = 70;
const BASE_Y = 225;
const ROW_GAP = (BASE_Y - TOP_Y) / (ROWS.length - 1);
const APEX_X = 120;
const BASE_HALF_WIDTH = 78;

type Slot = { x: number; y: number; color: string };

function buildSlots(): Slot[] {
  const slots: Slot[] = [];
  ROWS.forEach((count, rowIndex) => {
    const y = TOP_Y + rowIndex * ROW_GAP;
    const halfWidth = (BASE_HALF_WIDTH * rowIndex) / (ROWS.length - 1) + 6;
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const x = APEX_X - halfWidth + t * halfWidth * 2;
      slots.push({ x, y, color: COLORS[(rowIndex + i) % COLORS.length] });
    }
  });
  return slots;
}

const SLOTS = buildSlots();

export default function OrnamentTree({ count }: { count: number }) {
  const filled = Math.min(count, SLOTS.length);
  const overflow = count - SLOTS.length;

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 240 260"
        width="220"
        height="238"
        aria-hidden="true"
      >
        <rect x="108" y="222" width="24" height="26" rx="2" fill="#6b4423" />
        <polygon
          points="120,40 58,150 182,150"
          fill="#15402c"
          stroke="#1e4030"
          strokeWidth="2"
        />
        <polygon
          points="120,95 46,195 194,195"
          fill="#17462f"
          stroke="#1e4030"
          strokeWidth="2"
        />
        <polygon
          points="120,150 34,228 206,228"
          fill="#194f33"
          stroke="#1e4030"
          strokeWidth="2"
        />
        <text x="120" y="38" textAnchor="middle" fontSize="22">
          ⭐
        </text>
        {SLOTS.map((slot, i) =>
          i < filled ? (
            <circle
              key={i}
              cx={slot.x}
              cy={slot.y}
              r={7}
              fill={slot.color}
              stroke="#0b1f17"
              strokeWidth="1.5"
            />
          ) : (
            <circle
              key={i}
              cx={slot.x}
              cy={slot.y}
              r={6}
              fill="none"
              stroke="#f3f1e7"
              strokeOpacity={0.2}
              strokeDasharray="2 2"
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
