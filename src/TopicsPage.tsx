import { motion } from "framer-motion";

function TopicsPage() {
  return (
    <div className="min-h-screen bg-surface text-slate-50">
      <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-surface/90 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1680px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="" className="h-9 w-9" aria-hidden />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">
                Green computing
              </p>
              <p className="text-base font-semibold text-slate-100">
                Concepts & future scope
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              try {
                if (window.opener) window.opener.focus();
              } catch {
                /* ignore */
              }
              window.close();
            }}
            className="btn-secondary !rounded-xl !px-4 !py-2.5 text-sm"
            aria-label="Back to dashboard (closes this tab)"
          >
            Dashboard
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1680px] px-4 pb-20 pt-6 sm:px-6 lg:px-8 lg:pt-8">
        <motion.section
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="section-card grid gap-6 p-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-8 lg:p-8"
        >
          <div>
            <p className="section-eyebrow">Theory view</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl xl:text-5xl">
              Green Computing & Sustainable IT
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-400 md:text-lg">
              Green computing is about designing, using, and disposing of computer
              systems in a way that minimizes their environmental impact while
              still delivering the performance people need. It covers hardware,
              software, data centers, networks, and the decisions engineers make
              every day.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <IconTile label="Less power" />
            <IconTile label="Less e‑waste" />
            <IconTile label="Smart data centers" />
            <IconTile label="Greener software" />
          </div>
        </motion.section>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          <QuickNav label="What is it?" targetId="topic-what" />
          <QuickNav label="Problems" targetId="topic-problems" />
          <QuickNav label="Hardware" targetId="topic-hardware" />
          <QuickNav label="Software" targetId="topic-software" />
          <QuickNav label="Cloud" targetId="topic-cloud" />
          <QuickNav label="Data centers" targetId="topic-dc" />
          <QuickNav label="E‑waste" targetId="topic-ewaste" />
          <QuickNav label="Engineer role" targetId="topic-role" />
          <QuickNav label="Advantages" targetId="topic-advantages" />
          <QuickNav label="Challenges" targetId="topic-challenges" />
          <QuickNav label="Future scope" targetId="topic-future" />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <TopicCard
            id="topic-what"
            title="What is green computing?"
            subtitle="Environmentally responsible use of computers"
            points={[
              "Reduces power consumption across devices and infrastructure.",
              "Minimizes electronic waste (e‑waste) through reuse and recycling.",
              "Promotes sustainable IT practices from design to disposal."
            ]}
            footer="In short: green computing focuses on reducing the environmental impact of IT systems over their entire life cycle."
          />

          <TopicCard
            id="topic-problems"
            title="Problems with traditional computing"
            subtitle="Why we need sustainable IT"
            points={[
              "High power consumption from inefficient hardware and always‑on systems.",
              "Significant heat generation → heavy cooling requirements in data centers.",
              "Short hardware life cycles lead to frequent upgrades and more waste.",
              "Toxic e‑waste harms soil and water.",
              "Overall increase in carbon emissions from manufacturing and energy use."
            ]}
          />

          <TopicCard
            id="topic-hardware"
            title="Energy‑efficient hardware"
            subtitle="Using the right components"
            points={[
              "Low‑power processors and SoCs that deliver more performance per watt.",
              "Solid State Drives (SSDs) instead of spinning Hard Disk Drives (HDDs).",
              "Energy‑rated devices (e.g., ENERGY STAR) that meet efficiency standards.",
              "Efficient cooling systems and airflow design to reduce fan power."
            ]}
            footer="Result: less electricity used and less heat generated for the same work."
          />

          <TopicCard
            id="topic-software"
            title="Green software"
            subtitle="Efficient code = energy saving"
            points={[
              "Optimized algorithms that finish work in fewer CPU cycles.",
              "Reducing CPU usage by avoiding busy‑waiting and unnecessary polling.",
              "Minimizing background processes and network calls.",
              "Efficient memory management to lower disk swapping and cache misses."
            ]}
            footer="When millions of users run an app, small code optimizations can translate into huge energy savings."
          />

          <TopicCard
            id="topic-cloud"
            title="Virtualization & cloud computing"
            subtitle="Doing more with fewer servers"
            points={[
              "Multiple virtual machines or containers run on a single physical server.",
              "Reduces the number of physical servers needed for the same workload.",
              "Improves resource utilization by sharing CPU, memory, and storage."
            ]}
            footer="Benefits: power savings, less hardware to manufacture, and reduced cooling needs."
          />

          <TopicCard
            id="topic-dc"
            title="Green data centers"
            subtitle="Making large‑scale infrastructure sustainable"
            points={[
              "Smart cooling systems (free‑air cooling, liquid cooling, hot/cold aisles).",
              "Use of renewable energy sources such as solar and wind where possible.",
              "AI‑based monitoring to tune power usage in real time.",
              "Hot and cold aisle containment to keep cooling efficient."
            ]}
            footer="Data centers are among the biggest power consumers, so improvements here have a massive impact."
          />

          <TopicCard
            id="topic-ewaste"
            title="E‑waste management"
            subtitle="Handling old hardware responsibly"
            points={[
              "Recycling old hardware instead of sending it to landfills.",
              "Reusing components or donating working devices where possible.",
              "Safe disposal of toxic materials to protect soil and water.",
              "Following certified e‑waste recycling programs and local regulations."
            ]}
          />

          <TopicCard
            id="topic-role"
            title="Role of a computer engineer"
            subtitle="Professional responsibility in green IT"
            points={[
              "Write energy‑efficient, well‑optimized code.",
              "Design systems and architectures that avoid over‑provisioning.",
              "Select sustainable, energy‑rated hardware and cloud options.",
              "Support and advocate for green IT policies in organizations."
            ]}
            footer="Green computing is part of ethical and professional responsibility for engineers."
          />

          <TopicCard
            id="topic-advantages"
            title="Advantages of green computing"
            subtitle="Why organizations care"
            points={[
              "Reduced power consumption, especially in data centers.",
              "Lower carbon footprint and progress towards sustainability goals.",
              "Cost savings over the long term on electricity and cooling.",
              "Better corporate image and compliance with environmental regulations."
            ]}
          />

          <TopicCard
            id="topic-challenges"
            title="Challenges and trade‑offs"
            subtitle="Why it is not always easy"
            points={[
              "High initial investment in efficient hardware and retrofitting old systems.",
              "Lack of awareness or training about green IT best practices.",
              "Performance vs. energy trade‑offs when tuning systems."
            ]}
          />

          <TopicCard
            id="topic-future"
            title="Future scope"
            subtitle="Where green computing is heading"
            className="md:col-span-2"
            points={[
              "AI‑based energy optimization for workloads, networks, and cooling.",
              "Carbon‑aware computing that schedules work when grids are cleaner.",
              "Data centers powered entirely by renewable energy.",
              "Green coding standards and tools that measure the energy footprint of software."
            ]}
          />
        </div>
      </main>
    </div>
  );
}

interface TopicCardProps {
  id: string;
  title: string;
  subtitle: string;
  points: string[];
  footer?: string;
  className?: string;
}

function TopicCard({ id, title, subtitle, points, footer, className = "" }: TopicCardProps) {
  return (
    <motion.section
      id={id}
      initial={{ y: 14, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.3 }}
      className={`section-card scroll-mt-24 p-5 ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-500/30 bg-brand-500/10">
          <span className="h-2 w-2 rounded-full bg-brand-400" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold text-slate-100 md:text-xl">{title}</h2>
          <p className="mt-1 text-sm text-brand-400 md:text-base">{subtitle}</p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300 md:text-base">
            {points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-400" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          {footer && (
            <p className="mt-3 text-sm leading-relaxed text-slate-500 md:text-base">{footer}</p>
          )}
        </div>
      </div>
    </motion.section>
  );
}

function IconTile({ label }: { label: string }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-slate-800/60 bg-slate-950/50 p-4">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-brand-400 to-accent-cyan text-sm font-bold text-slate-950">
        ✓
      </span>
      <span className="text-base font-medium text-slate-200">{label}</span>
    </div>
  );
}

function QuickNav({ label, targetId }: { label: string; targetId: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className="rounded-xl border border-slate-800/60 bg-slate-950/40 px-3.5 py-3 text-left text-sm font-medium text-slate-300 transition-colors hover:border-brand-500/40 hover:text-brand-400 md:text-base"
    >
      {label}
    </button>
  );
}

export default TopicsPage;
