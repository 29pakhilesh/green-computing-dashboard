import { useEffect, useMemo, useState, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import {
  HARDWARE_DB,
  DeviceCategory,
  ELECTRICITY_MIXES,
  type ElectricityMixKey,
  energyKWh,
  emissionsKg
} from "../data/hardware";
import { CustomSelect } from "./CustomSelect";
import { Collapsible } from "./Collapsible";
import { CustomCheckbox } from "./CustomCheckbox";
import { CustomSlider } from "./CustomSlider";

const Charts = lazy(() => import("./EnergyCharts"));

const KM_PER_KG_CO2 = 4.3;
const TREES_PER_KG_CO2 = 1 / 21.0;

function recommendations({
  hours,
  dailyEmissions,
  category,
  deviceName,
  deviceEfficiency,
  usedPowerWatts,
  avgPowerWatts,
  reducedHours
}: {
  hours: number;
  dailyEmissions: number;
  category: DeviceCategory;
  deviceName: string;
  deviceEfficiency: number;
  usedPowerWatts: number;
  avgPowerWatts: number;
  reducedHours: number;
}): string {
  if (hours > 10) {
    return "Your runtime is very high. Enable aggressive sleep/idle timeouts and batch heavy work into shorter windows.";
  }
  if (dailyEmissions > 3) {
    return "This workload emits several kg of CO₂ per day. Run it when the grid mix is cleaner and avoid leaving it idle.";
  }
  if (usedPowerWatts > avgPowerWatts + 15) {
    return `Your current power draw (~${usedPowerWatts}W) is above the device average (${avgPowerWatts}W). Lower power by enabling a power-saver plan, reducing background tasks, and limiting max boost states.`;
  }
  if (category === "gpu") {
    return deviceEfficiency < 70
      ? `GPUs like ${deviceName} can consume a lot of energy. Consider switching to a more efficient model, using mixed precision, and shortening training runs.`
      : `GPUs like ${deviceName} are powerful but energy hungry. Prefer shorter training runs, mixed precision, and schedule heavy jobs in efficient windows.`;
  }
  if (category === "laptop" || category === "desktop") {
    if (reducedHours < hours) {
      const saved = hours - reducedHours;
      return `Reducing usage by ${saved} hour(s)/day improves efficiency immediately. Keep background apps minimal and let the system sleep when idle.`;
    }
    return "You are on powerful desktop or laptop hardware. Use efficient power plans, avoid running heavy apps together, and let the system sleep when idle.";
  }
  if (category === "phone") {
    return reducedHours < hours
      ? "Even on phones, reducing streaming/screen time helps. Try lowering playback quality when possible and enable low-power mode."
      : "Phones are very efficient per hour, but streaming HD video and gaming can still add up. Prefer Wi‑Fi over cellular, and enable low‑power mode when possible.";
  }
  return "You are in a good range. Maintain short active sessions and keep firmware, drivers, and power plans tuned for efficiency.";
}

const CATEGORIES: DeviceCategory[] = ["cpu", "gpu", "laptop", "desktop", "phone"];

export function EnergyCalculator() {
  const [category, setCategory] = useState<DeviceCategory>("gpu");
  const [deviceId, setDeviceId] = useState<string>("rtx-5070");
  const [hours, setHours] = useState(4);
  const [manualPower, setManualPower] = useState<number | undefined>();
  const [mixKey, setMixKey] = useState<ElectricityMixKey>("global_avg");
  const [reducedHours, setReducedHours] = useState<number>(3);
  const [checks, setChecks] = useState<Record<string, boolean>>({
    sleep: true,
    powerPlan: true,
    background: false,
    rightSize: false,
    ssd: false,
    eWaste: false,
    workloadSchedule: true
  });

  const device = useMemo(
    () => HARDWARE_DB.find((d) => d.id === deviceId)!,
    [deviceId]
  );

  const deviceOptions = useMemo(
    () =>
      HARDWARE_DB.filter((d) => d.category === category).map((d) => ({
        value: d.id,
        label: d.name
      })),
    [category]
  );

  const mixOptions = useMemo(
    () =>
      Object.entries(ELECTRICITY_MIXES).map(([key, v]) => ({
        value: key,
        label: `${v.label} (${v.emissionFactorKgPerKwh} kg/kWh)`
      })),
    []
  );

  useEffect(() => {
    setReducedHours((v) => Math.min(Math.max(1, v), hours));
  }, [hours]);

  const power = manualPower ?? device.avgPowerWatts;
  const emissionFactor = ELECTRICITY_MIXES[mixKey].emissionFactorKgPerKwh;
  const dailyEnergy = energyKWh(power, hours);
  const dailyEmissions = emissionsKg(power, hours, emissionFactor);
  const monthlyEnergy = dailyEnergy * 30;
  const monthlyEmissions = dailyEmissions * 30;
  const kmDriven = dailyEmissions * KM_PER_KG_CO2;
  const treesNeeded = dailyEmissions * 365 * TREES_PER_KG_CO2;
  const savedHours = Math.max(0, hours - reducedHours);
  const savedEnergy = energyKWh(power, savedHours);
  const savedEmissions = emissionsKg(power, savedHours, emissionFactor);
  const score = Math.max(
    0,
    Math.min(100, 100 - (dailyEmissions * 40 + (category === "gpu" ? 5 : 0) + (hours - 2) * 4))
  );

  const smartSuggestion = recommendations({
    hours,
    dailyEmissions,
    category,
    deviceName: device.name,
    deviceEfficiency: device.efficiencyScore,
    usedPowerWatts: power,
    avgPowerWatts: device.avgPowerWatts,
    reducedHours
  });

  return (
    <section id="calculator" className="scroll-mt-24 space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        className="section-card p-5 md:p-6"
      >
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="section-eyebrow">Calculator</p>
            <h2 className="section-title">Energy & Carbon</h2>
            <p className="section-desc">
              Estimate how much energy and CO₂ your daily compute consumes.
            </p>
          </div>
          <span className="badge shrink-0 self-start">Local · Private</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="space-y-5">
            <div>
              <span className="mb-2 block text-sm font-medium text-slate-300">
                Device type
              </span>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`rounded-lg px-3 py-2 text-sm font-medium capitalize transition-colors ${
                      c === category
                        ? "bg-brand-500/20 text-brand-400 ring-1 ring-brand-500/40"
                        : "bg-slate-900/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                    }`}
                    onClick={() => {
                      setCategory(c);
                      const first = HARDWARE_DB.find((d) => d.category === c);
                      if (first) setDeviceId(first.id);
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <CustomSelect
              label="Device model"
              value={deviceId}
              onChange={setDeviceId}
              options={deviceOptions}
            />

            <CustomSlider
              label="Daily active usage"
              value={hours}
              min={1}
              max={16}
              onChange={setHours}
              hint={`Reducing by 1 h saves ~${emissionsKg(power, 1, emissionFactor).toFixed(2)} kg CO₂/day`}
            />

            <CustomSlider
              label="What-if: reduced usage"
              value={reducedHours}
              min={1}
              max={hours}
              onChange={setReducedHours}
              accent="cyan"
              hint={`Save ~${savedEnergy.toFixed(2)} kWh & ${savedEmissions.toFixed(2)} kg/day`}
            />

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">
                Power draw (W)
                <span className="ml-1 font-normal text-slate-500">
                  — defaults from database
                </span>
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  inputMode="numeric"
                  value={power}
                  onChange={(e) => {
                    const n = Number(e.target.value.replace(/\D/g, ""));
                    setManualPower(n > 0 ? n : undefined);
                  }}
                  className="input-field w-24"
                />
                <button
                  type="button"
                  className="text-xs text-brand-400 transition-colors hover:text-brand-300"
                  onClick={() => setManualPower(undefined)}
                >
                  Reset ({device.avgPowerWatts}W)
                </button>
              </div>
            </div>

            <CustomSelect
              label="Electricity mix"
              value={mixKey}
              onChange={(v) => setMixKey(v as ElectricityMixKey)}
              options={mixOptions}
            />

            <Collapsible title="Assumptions & formulas">
              <div className="space-y-1.5">
                <p>CO₂ = kWh × {emissionFactor} kg/kWh (selected mix)</p>
                <p>Energy = (power watts × hours) / 1000</p>
                <p>Power defaults to device avg from the hardware database.</p>
              </div>
            </Collapsible>
          </div>

          <div className="space-y-4 rounded-xl border border-slate-800/60 bg-slate-950/40 p-4 md:p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Today&apos;s footprint
            </h3>
            <dl className="grid grid-cols-2 gap-3">
              <Stat label="Energy" value={`${dailyEnergy.toFixed(2)} kWh`} />
              <Stat label="CO₂ emitted" value={`${dailyEmissions.toFixed(2)} kg`} />
              <Stat label="Car travel" value={`${kmDriven.toFixed(1)} km`} />
              <Stat label="Trees to offset" value={`${treesNeeded.toFixed(1)} / yr`} />
            </dl>

            <div className="rounded-xl bg-slate-900/60 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-300">Green score</p>
                <span className="text-xl font-semibold text-brand-400">{score.toFixed(0)}</span>
              </div>
              <div className="relative mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-red-500 via-amber-400 to-brand-500"
                  style={{ width: `${score}%` }}
                />
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Aim for 80+ by reducing runtime and choosing efficient hardware.
              </p>
            </div>

            <div className="rounded-xl border border-brand-500/25 bg-brand-500/5 p-4">
              <p className="text-sm font-semibold text-brand-400">Smart suggestion</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {smartSuggestion}
              </p>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
                Sustainable IT checklist
              </p>
              <div className="space-y-2">
                <CustomCheckbox
                  label="Use sleep/hibernate & auto-timeouts"
                  checked={checks.sleep}
                  onChange={() => setChecks((c) => ({ ...c, sleep: !c.sleep }))}
                />
                <CustomCheckbox
                  label="Enable efficient power plan"
                  checked={checks.powerPlan}
                  onChange={() => setChecks((c) => ({ ...c, powerPlan: !c.powerPlan }))}
                />
                <CustomCheckbox
                  label="Reduce background apps & idle time"
                  checked={checks.background}
                  onChange={() => setChecks((c) => ({ ...c, background: !c.background }))}
                />
                <CustomCheckbox
                  label="Right-size workloads / avoid over-provisioning"
                  checked={checks.rightSize}
                  onChange={() => setChecks((c) => ({ ...c, rightSize: !c.rightSize }))}
                />
                <CustomCheckbox
                  label="Prefer SSDs over HDDs"
                  checked={checks.ssd}
                  onChange={() => setChecks((c) => ({ ...c, ssd: !c.ssd }))}
                />
                <CustomCheckbox
                  label="Recycle or responsibly dispose e‑waste"
                  checked={checks.eWaste}
                  onChange={() => setChecks((c) => ({ ...c, eWaste: !c.eWaste }))}
                />
                <CustomCheckbox
                  label="Schedule heavy jobs in efficient windows"
                  checked={checks.workloadSchedule}
                  onChange={() =>
                    setChecks((c) => ({ ...c, workloadSchedule: !c.workloadSchedule }))
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="section-card p-5 md:p-6"
      >
        <p className="section-eyebrow">Charts</p>
        <h3 className="section-title">Daily vs monthly impact</h3>
        <p className="section-desc mb-4">
          Visualize how small daily choices compound over time.
        </p>
        <Suspense
          fallback={
            <div className="flex min-h-[240px] items-center justify-center text-sm text-slate-500">
              Loading charts…
            </div>
          }
        >
          <Charts
            dailyEnergy={dailyEnergy}
            monthlyEnergy={monthlyEnergy}
            dailyEmissions={dailyEmissions}
            monthlyEmissions={monthlyEmissions}
          />
        </Suspense>
      </motion.div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat-tile !p-3">
      <dt className="stat-label !text-sm">{label}</dt>
      <dd className="stat-value !mt-1 !text-lg">{value}</dd>
    </div>
  );
}
