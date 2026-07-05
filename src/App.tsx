import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Layout, SectionKey } from "./components/Layout";
import { VoiceNarrator } from "./components/VoiceNarrator";
import { EnergyCalculator } from "./components/EnergyCalculator";
import { HardwareDatabase } from "./components/HardwareDatabase";
import { ComparisonTool } from "./components/ComparisonTool";
import { CaseStudies } from "./components/CaseStudies";
import { PhonesSection } from "./components/PhonesSection";
import { HomeScrollSteps } from "./components/HomeScrollSteps";
import {
  HARDWARE_DB,
  energyKWh,
  emissionsKg
} from "./data/hardware";
import type { HardwareDevice } from "./data/hardware";

function App() {
  const [section, setSection] = useState<SectionKey>("home");
  const [compareDevices, setCompareDevices] = useState<HardwareDevice[]>([]);
  const isNavigatingRef = useRef(false);

  const sampleHours = 4;
  const sampleCategory = "gpu";
  const KM_PER_KG_CO2 = 4.3;
  const TREES_PER_KG_CO2 = 1 / 21.0;
  const sampleDevice = HARDWARE_DB.find((d) => d.id === "rtx-5070")!;
  const samplePower = sampleDevice.avgPowerWatts;
  const sampleEnergy = energyKWh(samplePower, sampleHours);
  const sampleEmissions = emissionsKg(samplePower, sampleHours);
  const sampleKm = sampleEmissions * KM_PER_KG_CO2;
  const sampleTrees = sampleEmissions * TREES_PER_KG_CO2;
  const sampleScore = Math.max(
    0,
    Math.min(
      100,
      100 - (sampleEmissions * 40 + (sampleCategory === "gpu" ? 5 : 0) + (sampleHours - 2) * 4)
    )
  );

  const heroNarration =
    "Estimate the energy and carbon impact of your devices, compare greener hardware choices, " +
    "and see how large-scale operators approach sustainable infrastructure.";

  const handleToggleCompare = (device: HardwareDevice) => {
    setCompareDevices((current) => {
      const exists = current.find((d) => d.id === device.id);
      if (exists) {
        return current.filter((d) => d.id !== device.id);
      }
      if (current.length >= 3) {
        return [...current.slice(1), device];
      }
      return [...current, device];
    });
  };

  const navigateTo = (target: SectionKey) => {
    setSection(target);
    isNavigatingRef.current = true;

    const id = target === "home" ? "home" : target;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    window.setTimeout(() => {
      isNavigatingRef.current = false;
    }, 900);
  };

  useEffect(() => {
    const mapping: { key: SectionKey; id: string }[] = [
      { key: "home", id: "home" },
      { key: "calculator", id: "calculator" },
      { key: "hardware", id: "hardware" },
      { key: "compare", id: "compare" },
      { key: "cases", id: "cases" }
    ];

    const HEADER_LINE = 112;
    let rafId = 0;

    const resolveActiveSection = (): SectionKey => {
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 96;

      if (atBottom) return "cases";

      let active: SectionKey = "home";
      for (const { key, id } of mapping) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= HEADER_LINE) {
          active = key;
        }
      }
      return active;
    };

    const update = () => {
      rafId = 0;
      if (isNavigatingRef.current) return;
      const next = resolveActiveSection();
      setSection((cur) => (cur === next ? cur : next));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <Layout activeSection={section} onNavigate={navigateTo}>
      <section
        id="home"
        className="scroll-mt-24 section-card w-full p-5 lg:p-6 xl:p-7"
      >
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-5 xl:gap-6">
          <motion.div
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <p className="badge">
              Green computing analytics
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl xl:text-6xl xl:leading-tight">
              Measure, compare, and improve the{" "}
              <span className="bg-gradient-to-r from-brand-400 via-lime-300 to-accent-cyan bg-clip-text text-transparent">
                carbon impact
              </span>{" "}
              of your compute.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-400 md:text-lg">
              Estimate daily energy and CO₂ from your hardware and usage, compare
              devices side by side, and explore how the industry reduces emissions
              at scale.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    const url = `${window.location.origin}${window.location.pathname}#topic`;
                    window.open(url, "_blank", "noopener,noreferrer");
                  }
                }}
              >
                Open theory slides
                <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigateTo("hardware")}
              >
                Explore hardware
              </button>
              <VoiceNarrator text={heroNarration} />
            </div>
            <HomeScrollSteps
              steps={[
                {
                  title: "Measure energy & CO₂",
                  description:
                    "Pick a device (including Apple + phones), enter hours/day, and instantly see kWh + emissions."
                },
                {
                  title: "Compare efficiency",
                  description:
                    "Shortlist devices from the database and see the lowest-emissions option highlighted."
                },
                {
                  title: "Improve your score",
                  description:
                    "Get usage-aware suggestions like sleep/idle tips and smarter workload timing."
                }
              ]}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="relative flex flex-col gap-4 overflow-hidden rounded-xl border border-slate-800/60 bg-slate-950/50 p-5"
          >
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-10 top-4 h-32 w-32 rounded-full bg-emerald-500/20 blur-3xl" />
              <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />
            </div>

            <div className="relative">
              <p className="text-base font-semibold text-slate-100 md:text-lg">
                Where savings add up
              </p>
              <p className="mt-2 text-base text-slate-400 md:text-lg">
                Small changes to runtime, hardware choice, and idle behavior
                compound into meaningful energy and emissions differences.
              </p>
            </div>

            <div className="relative grid grid-cols-2 gap-3">
              <Mini
                label="Shorter active time"
                value="Cut daily hours first"
              />
              <Mini
                label="Efficient hardware"
                value="Lower W for same work"
              />
              <Mini
                label="Sleep & idle"
                value="Don’t leave gear on 24/7"
              />
              <Mini
                label="Smarter timing"
                value="Batch heavy workloads"
              />
            </div>

            <div className="relative rounded-2xl border border-slate-800 bg-black/30 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
                    Example footprint preview
                  </p>
                  <p className="mt-2 text-base text-slate-200">
                    RTX 5070 · {sampleHours} h/day
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
                    Green score
                  </p>
                  <p className="text-2xl font-semibold text-emerald-300">
                    {sampleScore.toFixed(0)}
                  </p>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-3 text-center">
                <SmallStat label="Energy" value={`${sampleEnergy.toFixed(2)} kWh`} />
                <SmallStat label="CO₂" value={`${sampleEmissions.toFixed(2)} kg`} />
                <SmallStat label="Equiv." value={`${sampleKm.toFixed(1)} km`} />
              </div>

              <div className="mt-3 flex items-center gap-3">
                <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-500"
                    style={{ width: `${sampleScore}%` }}
                  />
                </div>
                <p className="text-sm font-semibold text-slate-200">
                  Trees ~ {sampleTrees.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="relative rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4">
              <p className="text-sm font-semibold text-emerald-200 uppercase tracking-[0.18em]">
                Tip
              </p>
              <p className="mt-2 text-base text-emerald-100 md:text-base">
                Reduce runtime by even 1 hour/day, then compare devices using
                the same workload—efficiency improvements compound.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-5 border-t border-slate-800/60 pt-5">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <QuickLink
              title="Energy calculator"
              desc="Estimate kWh & CO₂ for your devices"
              onClick={() => navigateTo("calculator")}
            />
            <QuickLink
              title="Hardware database"
              desc="Browse CPUs, GPUs, laptops & phones"
              onClick={() => navigateTo("hardware")}
            />
            <QuickLink
              title="Compare devices"
              desc="Shortlist up to 3 and find the greenest"
              onClick={() => navigateTo("compare")}
            />
            <QuickLink
              title="Case studies"
              desc="How hyperscalers cut emissions"
              onClick={() => navigateTo("cases")}
            />
          </div>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat
              label="Clear numbers"
              value="kWh and CO₂ from typical power draw and hours of use."
            />
            <Stat
              label="Fair comparisons"
              value="Shortlist hardware and see which option emits less."
            />
            <Stat
              label="Practical tips"
              value="Suggestions tuned to device type and daily runtime."
            />
          </dl>
        </div>
      </section>

      <div className="mt-8 space-y-5">
        <EnergyCalculator />
        <HardwareDatabase onToggleCompare={handleToggleCompare} />
        <ComparisonTool devices={compareDevices} />
        <CaseStudies />
        <PhonesSection />
      </div>
    </Layout>
  );
}

function QuickLink({
  title,
  desc,
  onClick
}: {
  title: string;
  desc: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group rounded-xl border border-slate-800/60 bg-slate-950/40 p-4 text-left transition-colors hover:border-brand-500/40 hover:bg-slate-900/60"
    >
      <p className="text-base font-semibold text-slate-100 group-hover:text-brand-400">
        {title}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-slate-500 md:text-base">{desc}</p>
    </button>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat-tile">
      <dt className="stat-label">{label}</dt>
      <dd className="mt-1 text-base leading-relaxed text-slate-300">{value}</dd>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-800/60 bg-slate-950/40 px-3 py-3">
      <p className="text-sm font-medium uppercase tracking-wider text-slate-500 md:text-base">
        {label}
      </p>
      <p className="mt-1.5 text-base font-medium text-slate-100">{value}</p>
    </div>
  );
}

function SmallStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-800/50 bg-slate-950/40 p-3 text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-slate-500 md:text-base">
        {label}
      </p>
      <p className="mt-1 text-base font-semibold text-slate-100">{value}</p>
    </div>
  );
}

export default App;

