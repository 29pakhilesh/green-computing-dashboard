interface CustomCheckboxProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

export function CustomCheckbox({ label, checked, onChange }: CustomCheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onChange}
      className="flex w-full cursor-pointer items-start gap-3 rounded-xl border border-slate-800/60 bg-slate-950/30 px-3 py-2.5 text-left transition-colors hover:border-slate-700 hover:bg-slate-900/50"
    >
      <span
        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
          checked
            ? "border-brand-500 bg-brand-500 text-white"
            : "border-slate-600 bg-slate-900"
        }`}
      >
        {checked && (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
            <path d="M5 13l4 4L19 7" />
          </svg>
        )}
      </span>
      <span className="text-sm leading-relaxed text-slate-200 md:text-base">{label}</span>
    </button>
  );
}
