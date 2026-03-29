"use client";

export function ProgressDots({
  total,
  current,
}: {
  total: number;
  current: number;
}) {
  return (
    <div className="flex items-center justify-center gap-2" role="tablist">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`h-2 rounded-full transition-all duration-300 ${
            i === current
              ? "w-8 bg-cyan-400"
              : i < current
                ? "w-2 bg-cyan-500/50"
                : "w-2 bg-slate-600"
          }`}
          aria-current={i === current ? "step" : undefined}
        />
      ))}
    </div>
  );
}
