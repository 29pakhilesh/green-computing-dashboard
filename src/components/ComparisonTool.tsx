import { useMemo } from "react";
import { motion } from "framer-motion";
import type { HardwareDevice } from "../data/hardware";

export function ComparisonTool({ devices }: { devices: HardwareDevice[] }) {
  const sorted = useMemo(
    () => [...devices].sort((a, b) => b.efficiencyScore - a.efficiencyScore),
    [devices]
  );

  const best = sorted[0];

  if (devices.length === 0) {
    return (
      <section
        id="compare"
        className="scroll-mt-24 section-card p-5 text-base text-slate-400"
      >
        Select devices from the hardware database to compare their energy,
        emissions, and efficiency.
      </section>
    );
  }

  return (
    <section id="compare" className="scroll-mt-24 section-card p-5 md:p-6">
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="section-eyebrow">Compare</p>
          <h2 className="section-title">Device comparison</h2>
          <p className="section-desc">
            Compare energy use, emissions, and efficiency across shortlisted hardware.
          </p>
        </div>
        {best && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-base text-emerald-100 shadow-[0_0_30px_rgba(16,185,129,0.35)]"
          >
            <p className="font-semibold uppercase tracking-[0.18em]">
              Most efficient
            </p>
            <p className="mt-0.5 text-xs">{best.name}</p>
            <p className="text-base text-emerald-200">
              Efficiency score {best.efficiencyScore} ·{" "}
              {best.co2PerHourKg.toFixed(3)} kg CO₂/h
            </p>
          </motion.div>
        )}
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {sorted.map((d) => (
          <motion.div
            key={d.id}
            initial={{ y: 6, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className={`rounded-xl border px-3 py-3 text-sm ${
              d.id === best?.id
                ? "border-emerald-500/70 bg-emerald-500/10"
                : "border-slate-800 bg-slate-950/80"
            }`}
          >
            <p className="text-sm font-semibold text-slate-100">
              {d.name}
            </p>
            <p className="mt-0.5 text-base text-slate-400">
              {d.category.toUpperCase()} · TDP {d.tdpWatts}W
            </p>
            <dl className="mt-2 space-y-1.5">
              <Row label="Avg power" value={`${d.avgPowerWatts} W`} />
              <Row
                label="CO₂ per hour"
                value={`${d.co2PerHourKg.toFixed(3)} kg`}
              />
              <Row
                label="Efficiency"
                value={`${d.efficiencyScore}/100`}
                highlight={d.id === best?.id}
              />
            </dl>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  highlight
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-base text-slate-400">{label}</span>
      <span
        className={`text-sm font-semibold ${
          highlight ? "text-emerald-300" : "text-slate-100"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

