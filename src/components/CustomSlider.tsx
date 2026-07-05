interface CustomSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  hint?: string;
  accent?: "emerald" | "cyan";
}

export function CustomSlider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  hint,
  accent = "emerald"
}: CustomSliderProps) {
  const percent = ((value - min) / (max - min)) * 100;
  const trackColor = accent === "cyan" ? "#22d3ee" : "#22c55e";

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-slate-300 md:text-base">{label}</span>
        <span className="text-base font-semibold tabular-nums text-slate-100">
          {value} h/day
        </span>
      </div>
      <div className="relative">
        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full transition-all duration-150"
            style={{ width: `${percent}%`, backgroundColor: trackColor }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="custom-slider absolute inset-0 h-2 w-full cursor-pointer opacity-0"
          aria-label={label}
        />
        <div
          className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-white bg-slate-900 shadow-md transition-all"
          style={{ left: `calc(${percent}% - 8px)` }}
        />
      </div>
      {hint && <p className="mt-1.5 text-sm text-slate-500 md:text-base">{hint}</p>}
    </div>
  );
}
