import { useMemo } from "react";

type Props = {
  value: number;
  showPercent?: boolean;
  size?: "sm" | "md";
};

function clamp(n: number) {
  if (Number.isNaN(n)) return 0;
  return Math.max(0, Math.min(100, Math.round(n)));
}

export function ProgressBar({ value, showPercent = true, size = "md" }: Props) {
  const v = useMemo(() => clamp(value), [value]);

  const palette = useMemo(() => {
    if (v < 40) {
      return {
        track: "bg-surface-container-high/40",
        border: "border-outline-variant/40",
        fill: "from-slate-500 via-slate-400 to-slate-500",
        glow: "shadow-[0_0_18px_rgba(148,163,184,0.18)]",
        label: "text-slate-300",
      };
    }

    if (v < 80) {
      return {
        track: "bg-surface-container-high/40",
        border: "border-outline-variant/40",
        fill: "from-amber-500 via-yellow-400 to-amber-500",
        glow: "shadow-[0_0_18px_rgba(250,204,21,0.18)]",
        label: "text-yellow-200",
      };
    }

    return {
      track: "bg-surface-container-high/40",
      border: "border-outline-variant/40",
      fill: "from-emerald-500 via-green-400 to-emerald-500",
      glow: "shadow-[0_0_18px_rgba(34,197,94,0.18)]",
      label: "text-green-200",
    };
  }, [v]);

  const height = size === "sm" ? "h-2" : "h-3";

  return (
    <div className="flex items-center gap-3 min-w-[180px]">
      <div
        className={
          "relative flex-1 rounded-full border overflow-hidden " +
          palette.border +
          " " +
          palette.track +
          " " +
          height
        }
      >
        <div
          className={
            "absolute inset-y-0 left-0 rounded-full bg-linear-to-r " +
            palette.fill +
            " " +
            palette.glow +
            " transition-[width,background-color] duration-150 ease-linear bg-size-[200%_100%] animate-progress-shimmer"
          }
          style={{ width: `${v}%` }}
        />
      </div>
      {showPercent && (
        <div
          className={
            "w-12 text-right text-xs tabular-nums transition-colors duration-500 " +
            palette.label
          }
        >
          {v}%
        </div>
      )}
    </div>
  );
}
