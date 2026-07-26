export type Theme = "saffron" | "indigo" | "teal" | "rose" | "emerald";

export const themeMeta = {
  saffron: {
    label: "Saffron",
    color: "oklch(0.72 0.19 55)",
    tw: "bg-[oklch(0.72_0.19_55)]",
  },
  indigo: {
    label: "Indigo",
    color: "oklch(0.45 0.21 265)",
    tw: "bg-[oklch(0.45_0.21_265)]",
  },
  teal: {
    label: "Teal",
    color: "oklch(0.55 0.12 190)",
    tw: "bg-[oklch(0.55_0.12_190)]",
  },
  rose: {
    label: "Rose",
    color: "oklch(0.52 0.19 15)",
    tw: "bg-[oklch(0.52_0.19_15)]",
  },
  emerald: {
    label: "Emerald",
    color: "oklch(0.55 0.15 155)",
    tw: "bg-[oklch(0.55_0.15_155)]",
  },
} as const;

export const themes = Object.keys(themeMeta) as Theme[];

const STORAGE_KEY = "vidya-theme";

export function getStoredTheme(): Theme {
  if (typeof window === "undefined") return "saffron";
  const value = window.localStorage.getItem(STORAGE_KEY) as Theme | null;
  return themes.includes(value as Theme) ? (value as Theme) : "saffron";
}

export function setStoredTheme(theme: Theme) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, theme);
  document.documentElement.setAttribute("data-theme", theme);
}

export function initTheme() {
  if (typeof window === "undefined") return;
  const theme = getStoredTheme();
  document.documentElement.setAttribute("data-theme", theme);
}
