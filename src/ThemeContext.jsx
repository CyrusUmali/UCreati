// ThemeContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { THEMES } from "./js/themes";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeKey, setThemeKey] = useState(
    () => localStorage.getItem("theme") || "sage"
  );

  useEffect(() => {
    const theme = THEMES[themeKey];
    const root = document.documentElement;
    Object.entries(theme).forEach(([key, val]) => {
      if (key.startsWith("--")) root.style.setProperty(key, val);
    });
    localStorage.setItem("theme", themeKey);
  }, [themeKey]);

  return (
    <ThemeContext.Provider value={{ themeKey, setThemeKey }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);