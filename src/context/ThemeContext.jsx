import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext({ theme: "light", toggleTheme: () => {} });

function temaIniziale() {
  try {
    const salvato = localStorage.getItem("daily-times-theme");
    if (salvato === "light" || salvato === "dark") return salvato;
  } catch {
    /* ignora */
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// Context API: il tema chiaro/scuro è disponibile in tutta l'app senza passare props.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(temaIniziale);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("daily-times-theme", theme);
    } catch {
      /* ignora */
    }
  }, [theme]);

  const value = useMemo(
    () => ({ theme, toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")) }),
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
