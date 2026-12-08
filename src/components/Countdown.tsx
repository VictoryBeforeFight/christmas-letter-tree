"use client";

import { useEffect, useState } from "react";

function diffParts(target: number, now: number) {
  const ms = Math.max(0, target - now);
  const totalSeconds = Math.floor(ms / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    done: ms <= 0,
  };
}

export default function Countdown({ unlockIso }: { unlockIso: string }) {
  const target = new Date(unlockIso).getTime();
  const [parts, setParts] = useState(() => diffParts(target, Date.now()));

  useEffect(() => {
    const id = setInterval(() => {
      const next = diffParts(target, Date.now());
      setParts(next);
      if (next.done) {
        clearInterval(id);
        location.reload();
      }
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  const cell = (value: number, label: string) => (
    <div className="flex flex-col items-center gap-1.5">
      <div className="rounded-xl border border-accent-gold/20 bg-background/60 px-3 py-2 shadow-inner shadow-black/40">
        <span className="text-3xl font-heading tabular-nums text-accent-gold">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-xs text-foreground/60">{label}</span>
    </div>
  );

  return (
    <div className="flex items-center justify-center gap-2.5">
      {cell(parts.days, "일")}
      <span className="mb-5 text-xl text-accent-gold/40">:</span>
      {cell(parts.hours, "시간")}
      <span className="mb-5 text-xl text-accent-gold/40">:</span>
      {cell(parts.minutes, "분")}
      <span className="mb-5 text-xl text-accent-gold/40">:</span>
      {cell(parts.seconds, "초")}
    </div>
  );
}
