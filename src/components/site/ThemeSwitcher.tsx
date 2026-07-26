import { Palette } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { themes, themeMeta, type Theme } from "@/lib/theme";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-2 rounded-full border border-border bg-background/80 px-2 py-1.5 shadow-sm backdrop-blur-sm">
      <Palette className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
      <div className="flex items-center gap-1">
        {themes.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTheme(t)}
            aria-label={`Switch to ${themeMeta[t].label} theme`}
            title={themeMeta[t].label}
            className={`h-5 w-5 rounded-full transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
              theme === t ? "ring-2 ring-ink ring-offset-1" : ""
            }`}
            style={{ backgroundColor: themeMeta[t].color }}
          />
        ))}
      </div>
    </div>
  );
}

export function ThemeSwitcherMinimal() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-1.5">
      {themes.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => setTheme(t)}
          aria-label={`Switch to ${themeMeta[t].label} theme`}
          title={themeMeta[t].label}
          className={`h-4 w-4 rounded-full transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background ${
            theme === t ? "ring-1.5 ring-ink ring-offset-1" : ""
          }`}
          style={{ backgroundColor: themeMeta[t].color }}
        />
      ))}
    </div>
  );
}
