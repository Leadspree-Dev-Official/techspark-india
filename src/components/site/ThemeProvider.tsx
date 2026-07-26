import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { type Theme, getStoredTheme, setStoredTheme } from "@/lib/theme";

const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (theme: Theme) => void;
} | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("saffron");

  useEffect(() => {
    const stored = getStoredTheme();
    setStoredTheme(stored);
    setThemeState(stored);
  }, []);

  const setTheme = (theme: Theme) => {
    setStoredTheme(theme);
    setThemeState(theme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
