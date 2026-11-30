import { useTheme } from "../context/ThemeContext.jsx";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const scuro = theme === "dark";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-pressed={scuro}
      aria-label={scuro ? "Passa al tema chiaro" : "Passa al tema scuro"}
    >
      <span aria-hidden="true">{scuro ? "☀" : "☾"}</span>
      {scuro ? "Chiaro" : "Scuro"}
    </button>
  );
}
