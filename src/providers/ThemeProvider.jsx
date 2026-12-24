"use client";
import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

const ThemeContext = createContext({
  theme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
  mounted: false,
});

// Tiny external store
const listeners = new Set();
const subscribe = (callback) => {
  listeners.add(callback);
  // Keep multiple open tabs in sync
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
};
const notify = () => listeners.forEach((l) => l());
const noopSubscribe = () => () => {};

const applyTheme = (t) => {
  const root = document.documentElement;
  root.classList.toggle("light", t === "light");
  root.classList.toggle("dark", t !== "light");
  root.style.colorScheme = t === "light" ? "light" : "dark";
};

const readStored = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export function ThemeProvider({
  children,
  defaultTheme = "dark",
  storageKey = "portfolio-theme",
}) {
  // true on the client, false during SSR/hydration
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const theme = useSyncExternalStore(
    subscribe,
    () => readStored(storageKey) || defaultTheme,
    () => defaultTheme
  );

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const commitTheme = (newTheme) => {
    try {
      localStorage.setItem(storageKey, newTheme);
    } catch {
      /* Storage blocked; still apply theme */
    }
    flushSync(notify);
    applyTheme(newTheme);
  };

  const setTheme = (newTheme) => commitTheme(newTheme);

  //  View Transitions API
  const toggleTheme = (event) => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduceMotion) {
      commitTheme(nextTheme);
      return;
    }

    const rect = event?.currentTarget?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : 0;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => commitTheme(nextTheme));

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 600,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {});
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
