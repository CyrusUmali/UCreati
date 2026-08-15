// ThemeSwitcher.jsx
import { useState, useRef, useEffect } from "react";
import { THEMES } from "./js/themes";
import { useTheme } from "./ThemeContext";
import styles from "./ThemeSwitcher.module.css";

export default function ThemeSwitcher() {
  const { themeKey, setThemeKey } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className={styles.wrap} ref={ref}>
      <button
        className={styles.trigger}
        style={{ background: THEMES[themeKey]["--primary"] }}
        aria-label="Change color theme"
        onClick={() => setOpen((o) => !o)}
      />
      {open && (
        <div className={styles.popover}>
          {Object.entries(THEMES).map(([key, theme]) => (
            <button
              key={key}
              className={`${styles.swatch}${key === themeKey ? ` ${styles.active}` : ""}`}
              style={{ background: theme["--primary"] }}
              title={theme.name}
              onClick={() => { setThemeKey(key); setOpen(false); }}
            />
          ))}
        </div>
      )}
    </div>
  );
}