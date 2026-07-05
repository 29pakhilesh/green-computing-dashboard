export type DeviceCategory = "cpu" | "gpu" | "laptop" | "desktop" | "phone";

export interface HardwareDevice {
  id: string;
  name: string;
  category: DeviceCategory;
  manufacturer: string;
  formFactor: "desktop" | "laptop" | "phone" | "all-in-one" | "soc";
  year: number;
  tdpWatts: number;
  avgPowerWatts: number;
  co2PerHourKg: number;
  efficiencyScore: number;
  notes?: string;
}

export const EMISSION_FACTOR_KG_PER_KWH = 0.475;

export type ElectricityMixKey = "global_avg" | "renewables_high" | "grid_mixed" | "coal_intensive";

export const ELECTRICITY_MIXES: Record<
  ElectricityMixKey,
  { label: string; emissionFactorKgPerKwh: number; note: string }
> = {
  global_avg: {
    label: "Global average",
    emissionFactorKgPerKwh: 0.475,
    note: "Approximate world electricity mix (used as default)."
  },
  renewables_high: {
    label: "Renewables-heavy",
    emissionFactorKgPerKwh: 0.12,
    note: "Cleaner grid assumption (higher renewable share)."
  },
  grid_mixed: {
    label: "Mixed grid",
    emissionFactorKgPerKwh: 0.3,
    note: "A mid-range electricity mix assumption."
  },
  coal_intensive: {
    label: "Coal-intensive",
    emissionFactorKgPerKwh: 0.7,
    note: "More carbon-heavy grid assumption."
  }
};

function co2(watts: number): number {
  return (watts / 1000) * EMISSION_FACTOR_KG_PER_KWH;
}

function device(
  entry: Omit<HardwareDevice, "co2PerHourKg"> & { co2PerHourKg?: number }
): HardwareDevice {
  return {
    ...entry,
    co2PerHourKg: entry.co2PerHourKg ?? co2(entry.avgPowerWatts)
  };
}

export const HARDWARE_DB: HardwareDevice[] = [
  // ── Desktop CPUs (2024–2026) ──────────────────────────────────────────────
  device({
    id: "ryzen-5-9600x",
    name: "AMD Ryzen 5 9600X",
    category: "cpu",
    manufacturer: "AMD",
    formFactor: "desktop",
    year: 2024,
    tdpWatts: 65,
    avgPowerWatts: 48,
    efficiencyScore: 90,
    notes: "Zen 5 mid-range; strong efficiency for everyday and gaming workloads."
  }),
  device({
    id: "ryzen-7-9700x",
    name: "AMD Ryzen 7 9700X",
    category: "cpu",
    manufacturer: "AMD",
    formFactor: "desktop",
    year: 2024,
    tdpWatts: 65,
    avgPowerWatts: 52,
    efficiencyScore: 92,
    notes: "65 W TDP Zen 5 chip; excellent performance per watt."
  }),
  device({
    id: "ryzen-7-9800x3d",
    name: "AMD Ryzen 7 9800X3D",
    category: "cpu",
    manufacturer: "AMD",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 120,
    avgPowerWatts: 78,
    efficiencyScore: 91,
    notes: "Zen 5 with 3D V-Cache; top gaming efficiency in its class."
  }),
  device({
    id: "ryzen-9-9950x",
    name: "AMD Ryzen 9 9950X",
    category: "cpu",
    manufacturer: "AMD",
    formFactor: "desktop",
    year: 2024,
    tdpWatts: 170,
    avgPowerWatts: 135,
    efficiencyScore: 78,
    notes: "16-core Zen 5 flagship for heavy multithreaded work."
  }),
  device({
    id: "ryzen-9-9950x3d",
    name: "AMD Ryzen 9 9950X3D",
    category: "cpu",
    manufacturer: "AMD",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 170,
    avgPowerWatts: 145,
    efficiencyScore: 76,
    notes: "High-end Zen 5 with 3D V-Cache for creators and gamers."
  }),
  device({
    id: "intel-ultra-5-225",
    name: "Intel Core Ultra 5 225",
    category: "cpu",
    manufacturer: "Intel",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 65,
    avgPowerWatts: 42,
    efficiencyScore: 88,
    notes: "Arrow Lake mid-range; integrated NPU for AI-assisted tasks."
  }),
  device({
    id: "intel-ultra-7-265k",
    name: "Intel Core Ultra 7 265K",
    category: "cpu",
    manufacturer: "Intel",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 125,
    avgPowerWatts: 82,
    efficiencyScore: 80,
    notes: "Arrow Lake performance tier with improved idle power."
  }),
  device({
    id: "intel-ultra-9-285k",
    name: "Intel Core Ultra 9 285K",
    category: "cpu",
    manufacturer: "Intel",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 125,
    avgPowerWatts: 105,
    efficiencyScore: 72,
    notes: "Flagship Arrow Lake desktop; high burst power under load."
  }),
  device({
    id: "intel-i7-14700",
    name: "Intel Core i7-14700",
    category: "cpu",
    manufacturer: "Intel",
    formFactor: "desktop",
    year: 2023,
    tdpWatts: 125,
    avgPowerWatts: 78,
    efficiencyScore: 74,
    notes: "Still widely deployed 14th-gen Raptor Lake Refresh part."
  }),

  // ── Desktop GPUs (2024–2026) ──────────────────────────────────────────────
  device({
    id: "rtx-5060",
    name: "NVIDIA GeForce RTX 5060",
    category: "gpu",
    manufacturer: "NVIDIA",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 145,
    avgPowerWatts: 115,
    efficiencyScore: 84,
    notes: "Blackwell entry GPU; much better perf/watt than RTX 3060 generation."
  }),
  device({
    id: "rtx-5060-ti",
    name: "NVIDIA GeForce RTX 5060 Ti",
    category: "gpu",
    manufacturer: "NVIDIA",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 180,
    avgPowerWatts: 145,
    efficiencyScore: 82,
    notes: "Strong 1440p card with DLSS 4 and improved idle draw."
  }),
  device({
    id: "rtx-5070",
    name: "NVIDIA GeForce RTX 5070",
    category: "gpu",
    manufacturer: "NVIDIA",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 250,
    avgPowerWatts: 200,
    efficiencyScore: 78,
    notes: "Sweet-spot Blackwell GPU for modern gaming and AI inference."
  }),
  device({
    id: "rtx-5080",
    name: "NVIDIA GeForce RTX 5080",
    category: "gpu",
    manufacturer: "NVIDIA",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 360,
    avgPowerWatts: 295,
    efficiencyScore: 70,
    notes: "High-end Blackwell; significant performance at lower power than RTX 4080."
  }),
  device({
    id: "rtx-5090",
    name: "NVIDIA GeForce RTX 5090",
    category: "gpu",
    manufacturer: "NVIDIA",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 575,
    avgPowerWatts: 450,
    efficiencyScore: 58,
    notes: "Flagship Blackwell GPU; extreme throughput and power draw."
  }),
  device({
    id: "rx-9070-xt",
    name: "AMD Radeon RX 9070 XT",
    category: "gpu",
    manufacturer: "AMD",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 280,
    avgPowerWatts: 230,
    efficiencyScore: 75,
    notes: "RDNA 4 competitor to RTX 5070 class cards."
  }),
  device({
    id: "rx-9060-xt",
    name: "AMD Radeon RX 9060 XT",
    category: "gpu",
    manufacturer: "AMD",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 160,
    avgPowerWatts: 130,
    efficiencyScore: 83,
    notes: "Efficient RDNA 4 option for 1080p–1440p gaming."
  }),
  device({
    id: "integrated-graphics",
    name: "Integrated graphics (modern iGPU)",
    category: "gpu",
    manufacturer: "Generic",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 35,
    avgPowerWatts: 25,
    efficiencyScore: 94,
    notes: "Very efficient for office, browsing, and light creative work."
  }),

  // ── Laptops ─────────────────────────────────────────────────────────────────
  device({
    id: "macbook-air-m4",
    name: 'MacBook Air 13" (M4)',
    category: "laptop",
    manufacturer: "Apple",
    formFactor: "laptop",
    year: 2025,
    tdpWatts: 22,
    avgPowerWatts: 14,
    efficiencyScore: 97,
    notes: "Fanless M4 SoC; industry-leading idle and light-task efficiency."
  }),
  device({
    id: "macbook-pro-m4-pro",
    name: 'MacBook Pro 14" (M4 Pro)',
    category: "laptop",
    manufacturer: "Apple",
    formFactor: "laptop",
    year: 2024,
    tdpWatts: 40,
    avgPowerWatts: 30,
    efficiencyScore: 93,
    notes: "Pro workloads with excellent battery life on Apple Silicon."
  }),
  device({
    id: "macbook-pro-m4-max",
    name: 'MacBook Pro 16" (M4 Max)',
    category: "laptop",
    manufacturer: "Apple",
    formFactor: "laptop",
    year: 2024,
    tdpWatts: 75,
    avgPowerWatts: 55,
    efficiencyScore: 86,
    notes: "Mobile workstation class; high performance but still efficient vs x86."
  }),
  device({
    id: "snapdragon-x-elite",
    name: "Copilot+ PC (Snapdragon X Elite)",
    category: "laptop",
    manufacturer: "Qualcomm",
    formFactor: "laptop",
    year: 2024,
    tdpWatts: 45,
    avgPowerWatts: 22,
    efficiencyScore: 94,
    notes: "ARM Windows laptop with NPU; very low power for everyday use."
  }),
  device({
    id: "ultrabook-copilot",
    name: 'Intel Core Ultra 7 Copilot+ Ultrabook 14"',
    category: "laptop",
    manufacturer: "Generic",
    formFactor: "laptop",
    year: 2025,
    tdpWatts: 28,
    avgPowerWatts: 20,
    efficiencyScore: 91,
    notes: "Modern thin-and-light with Lunar Lake / Core Ultra low-power design."
  }),
  device({
    id: "gaming-laptop-5070",
    name: 'Gaming Laptop 16" (RTX 5070)',
    category: "laptop",
    manufacturer: "Generic",
    formFactor: "laptop",
    year: 2025,
    tdpWatts: 140,
    avgPowerWatts: 105,
    efficiencyScore: 68,
    notes: "Mobile Blackwell gaming; high draw when GPU is fully utilized."
  }),
  device({
    id: "thinkpad-t14-gen6",
    name: "Lenovo ThinkPad T14 Gen 6",
    category: "laptop",
    manufacturer: "Lenovo",
    formFactor: "laptop",
    year: 2025,
    tdpWatts: 35,
    avgPowerWatts: 24,
    efficiencyScore: 89,
    notes: "Business laptop tuned for reliability and moderate power use."
  }),

  // ── Desktops & all-in-ones ──────────────────────────────────────────────────
  device({
    id: "mac-mini-m4",
    name: "Mac mini (M4)",
    category: "desktop",
    manufacturer: "Apple",
    formFactor: "desktop",
    year: 2024,
    tdpWatts: 35,
    avgPowerWatts: 22,
    efficiencyScore: 95,
    notes: "Compact desktop with very low idle power."
  }),
  device({
    id: "mac-mini-m4-pro",
    name: "Mac mini (M4 Pro)",
    category: "desktop",
    manufacturer: "Apple",
    formFactor: "desktop",
    year: 2024,
    tdpWatts: 55,
    avgPowerWatts: 38,
    efficiencyScore: 91,
    notes: "Small form factor with pro-grade CPU/GPU for creators."
  }),
  device({
    id: "mac-studio-m4-max",
    name: "Mac Studio (M4 Max)",
    category: "desktop",
    manufacturer: "Apple",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 120,
    avgPowerWatts: 85,
    efficiencyScore: 84,
    notes: "Compact workstation; efficient relative to comparable x86 towers."
  }),
  device({
    id: "imac-24-m4",
    name: 'iMac 24" (M4)',
    category: "desktop",
    manufacturer: "Apple",
    formFactor: "all-in-one",
    year: 2024,
    tdpWatts: 60,
    avgPowerWatts: 42,
    efficiencyScore: 90,
    notes: "All-in-one with 4.5K display; includes screen power in typical use."
  }),
  device({
    id: "gaming-desktop-5070",
    name: "Gaming Desktop (Ryzen 7 + RTX 5070)",
    category: "desktop",
    manufacturer: "Generic",
    formFactor: "desktop",
    year: 2025,
    tdpWatts: 380,
    avgPowerWatts: 280,
    efficiencyScore: 65,
    notes: "Typical 2025 gaming PC under mixed CPU/GPU load."
  }),

  // ── Phones (2024–2026) ────────────────────────────────────────────────────
  device({
    id: "iphone-17-pro",
    name: "iPhone 17 Pro",
    category: "phone",
    manufacturer: "Apple",
    formFactor: "phone",
    year: 2025,
    tdpWatts: 16,
    avgPowerWatts: 7,
    efficiencyScore: 98,
    notes: "A19 Pro SoC with advanced power gating and LTPO OLED."
  }),
  device({
    id: "iphone-17",
    name: "iPhone 17",
    category: "phone",
    manufacturer: "Apple",
    formFactor: "phone",
    year: 2025,
    tdpWatts: 14,
    avgPowerWatts: 6,
    efficiencyScore: 98,
    notes: "Standard 2025 iPhone; very efficient for daily use."
  }),
  device({
    id: "iphone-16e",
    name: "iPhone 16e",
    category: "phone",
    manufacturer: "Apple",
    formFactor: "phone",
    year: 2025,
    tdpWatts: 11,
    avgPowerWatts: 5,
    efficiencyScore: 99,
    notes: "Budget-friendly Apple phone with strong battery efficiency."
  }),
  device({
    id: "pixel-10-pro",
    name: "Google Pixel 10 Pro",
    category: "phone",
    manufacturer: "Google",
    formFactor: "phone",
    year: 2025,
    tdpWatts: 16,
    avgPowerWatts: 7,
    efficiencyScore: 97,
    notes: "Tensor G5 with on-device AI; efficient for typical smartphone tasks."
  }),
  device({
    id: "pixel-10",
    name: "Google Pixel 10",
    category: "phone",
    manufacturer: "Google",
    formFactor: "phone",
    year: 2025,
    tdpWatts: 14,
    avgPowerWatts: 6,
    efficiencyScore: 97,
    notes: "Mid-range Pixel with long software support horizon."
  }),
  device({
    id: "galaxy-s26-ultra",
    name: "Samsung Galaxy S26 Ultra",
    category: "phone",
    manufacturer: "Samsung",
    formFactor: "phone",
    year: 2026,
    tdpWatts: 20,
    avgPowerWatts: 9,
    efficiencyScore: 94,
    notes: "Large AMOLED and Snapdragon 8 Elite Gen 5; higher draw when gaming."
  }),
  device({
    id: "galaxy-s26",
    name: "Samsung Galaxy S26",
    category: "phone",
    manufacturer: "Samsung",
    formFactor: "phone",
    year: 2026,
    tdpWatts: 17,
    avgPowerWatts: 8,
    efficiencyScore: 96,
    notes: "2026 flagship with improved display and modem efficiency."
  }),
  device({
    id: "oneplus-13",
    name: "OnePlus 13",
    category: "phone",
    manufacturer: "OnePlus",
    formFactor: "phone",
    year: 2025,
    tdpWatts: 18,
    avgPowerWatts: 8,
    efficiencyScore: 95,
    notes: "Fast charging flagship; efficient Snapdragon 8 Elite platform."
  }),
  device({
    id: "budget-android-2025",
    name: "Mid-range Android (2025)",
    category: "phone",
    manufacturer: "Generic",
    formFactor: "phone",
    year: 2025,
    tdpWatts: 12,
    avgPowerWatts: 5,
    efficiencyScore: 97,
    notes: "Snapdragon 7 / Dimensity 7300 class; great efficiency per dollar."
  }),
  device({
    id: "gaming-phone-2025",
    name: "Gaming phone (2025)",
    category: "phone",
    manufacturer: "Generic",
    formFactor: "phone",
    year: 2025,
    tdpWatts: 26,
    avgPowerWatts: 11,
    efficiencyScore: 89,
    notes: "High refresh display and sustained gaming loads increase draw."
  }),
  device({
    id: "feature-phone",
    name: "Basic feature phone",
    category: "phone",
    manufacturer: "Generic",
    formFactor: "phone",
    year: 2024,
    tdpWatts: 5,
    avgPowerWatts: 2,
    efficiencyScore: 99,
    notes: "Very low power usage; limited smart features."
  })
];

export function energyKWh(powerWatts: number, hoursPerDay: number): number {
  return (powerWatts * hoursPerDay) / 1000;
}

export function emissionsKg(
  powerWatts: number,
  hoursPerDay: number,
  emissionFactorKgPerKwh: number = EMISSION_FACTOR_KG_PER_KWH
): number {
  return energyKWh(powerWatts, hoursPerDay) * emissionFactorKgPerKwh;
}
