import { ReactNode, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedGuide } from "./AnimatedGuide";

interface LayoutProps {
  children: ReactNode;
  onNavigate: (section: SectionKey) => void;
  activeSection: SectionKey;
}

export type SectionKey =
  | "home"
  | "calculator"
  | "hardware"
  | "compare"
  | "cases";

const guideMessages: Record<SectionKey, string> = {
  home: "Welcome! Start with Theory View to learn the concepts, then use the calculator to estimate your digital carbon footprint.",
  calculator:
    "Enter the device, hours of use, and power to see your energy use and emissions.",
  hardware:
    "Browse efficient CPUs, GPUs, and laptops. Filter and search to find greener options.",
  compare:
    "Compare devices side by side to see which delivers the lowest emissions.",
  cases:
    "Explore how hyperscalers like Google and AWS optimize for sustainability."
};

const navItems: { key: SectionKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "calculator", label: "Calculator" },
  { key: "hardware", label: "Hardware" },
  { key: "compare", label: "Compare" },
  { key: "cases", label: "Case Studies" }
];

export function Layout({ children, onNavigate, activeSection }: LayoutProps) {
  const [navOpen, setNavOpen] = useState(false);

  const openTheory = () => {
    if (typeof window !== "undefined") {
      const url = `${window.location.origin}${window.location.pathname}#topic`;
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-surface text-slate-50">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 12% 0%, rgba(34, 197, 94, 0.12), transparent 42%),
            radial-gradient(circle at 88% 8%, rgba(34, 211, 238, 0.08), transparent 45%)
          `
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)"
        }}
      />

      <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-surface/85 backdrop-blur-xl">
        <div className="relative mx-auto grid w-full max-w-[1680px] grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="flex min-w-0 items-center gap-3 rounded-xl transition-opacity hover:opacity-90"
          >
            <img
              src="/logo.svg"
              alt="Smart Green"
              className="h-9 w-9"
              loading="eager"
            />
            <div className="text-left">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">
                Smart Green
              </p>
              <p className="text-base font-semibold text-slate-100">
                Computing Dashboard
              </p>
            </div>
          </button>

          <nav className="hidden items-center justify-center gap-1 md:flex">
            {navItems.map(({ key, label }) => (
              <NavLink
                key={key}
                label={label}
                active={activeSection === key}
                onClick={() => onNavigate(key)}
              />
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn-secondary hidden !rounded-full !px-4 !py-2.5 text-sm sm:inline-flex"
              onClick={openTheory}
            >
              <BookIcon />
              Theory
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-300 transition-colors hover:border-slate-600 hover:text-white md:hidden"
              onClick={() => setNavOpen((v) => !v)}
              aria-label="Toggle navigation"
              aria-expanded={navOpen}
            >
              {navOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {navOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden border-t border-slate-800/60 bg-surface-raised/95 md:hidden"
            >
              <div className="flex flex-col gap-0.5 px-4 py-3">
                {navItems.map(({ key, label }) => (
                  <NavLink
                    key={key}
                    label={label}
                    active={activeSection === key}
                    onClick={() => {
                      onNavigate(key);
                      setNavOpen(false);
                    }}
                    mobile
                  />
                ))}
                <button
                  type="button"
                  className="btn-secondary mt-2 w-full !rounded-xl"
                  onClick={() => {
                    openTheory();
                    setNavOpen(false);
                  }}
                >
                  <BookIcon />
                  Theory View
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 pt-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-5 lg:pt-8 xl:grid-cols-[minmax(0,1fr)_300px]">
          <main className="min-w-0 pb-32">{children}</main>
          {/* Spacer column — guide is fixed, this reserves layout width */}
          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </div>

      <AnimatedGuide
        message={guideMessages[activeSection]}
        activeSection={activeSection}
        onNavigate={onNavigate}
      />

      <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800/60 bg-surface/95 shadow-[0_-8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1680px] flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:px-6 lg:px-8 md:flex-row md:py-5 md:text-left">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="" className="h-7 w-7 opacity-80" aria-hidden />
            <div>
              <p className="text-base font-medium text-slate-300">
                Smart Green Computing Dashboard
              </p>
              <p className="mt-0.5 text-sm text-slate-500">
                Measure smarter. Emit less.
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-500">
            All calculations run locally in your browser — no data leaves your device.
          </p>
        </div>
      </footer>

    </div>
  );
}

interface NavLinkProps {
  label: string;
  active?: boolean;
  onClick: () => void;
  mobile?: boolean;
}

function NavLink({ label, active, onClick, mobile }: NavLinkProps) {
  if (mobile) {
    return (
      <button
        onClick={onClick}
        className={`rounded-xl px-4 py-3 text-left text-base font-medium transition-colors ${
          active
            ? "bg-brand-500/15 text-brand-400"
            : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
        }`}
      >
        {label}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`relative rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
        active ? "text-brand-400" : "text-slate-400 hover:text-slate-200"
      }`}
    >
      {label}
      {active && (
        <motion.span
          layoutId="nav-indicator"
          className="absolute inset-x-2 -bottom-[13px] h-0.5 rounded-full bg-brand-500"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </button>
  );
}

function BookIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}
