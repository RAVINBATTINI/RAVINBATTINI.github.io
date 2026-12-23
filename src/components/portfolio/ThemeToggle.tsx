import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export function ThemeToggle() {
  // The server always renders dark; the saved choice is read after hydration.
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing: the choice simply lasts for this visit.
    }
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="group relative grid size-11 place-items-center rounded-full border border-border transition-colors hover:border-foreground"
    >
      <span
        aria-hidden="true"
        className="relative block size-4 overflow-hidden rounded-full border border-foreground"
      >
        <span
          className={`absolute inset-y-0 left-0 w-1/2 bg-foreground transition-transform duration-500 ${
            theme === "dark" ? "translate-x-0" : "translate-x-full"
          }`}
        />
      </span>
    </button>
  );
}
