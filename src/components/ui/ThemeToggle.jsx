"use client";
import { useTheme } from "@/providers/ThemeProvider";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ThemeToggle({ className = "", size = 18 }) {
  const { theme, toggleTheme, mounted } = useTheme();

  // Same footprint as the real button so nothing shifts on hydration
  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className={`theme-toggle theme-toggle--dark opacity-60 ${className}`}
      >
        <Sun size={size} />
      </span>
    );
  }

  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.88, rotate: -8 }}
      aria-label={label}
      title={label}
      className={`theme-toggle ${isDark ? "theme-toggle--dark" : "theme-toggle--light"} ${className}`}
    >
      {/* Twinkling stars (visible in light mode around the moon) */}
      <span className="theme-toggle__star theme-toggle__star--1" aria-hidden="true" />
      <span className="theme-toggle__star theme-toggle__star--2" aria-hidden="true" />
      <span className="theme-toggle__star theme-toggle__star--3" aria-hidden="true" />

      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          className="relative z-10 flex items-center justify-center"
          initial={{ y: 14, rotate: -90, scale: 0.4, opacity: 0 }}
          animate={{ y: 0, rotate: 0, scale: 1, opacity: 1 }}
          exit={{ y: -14, rotate: 90, scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
        >
          {isDark ? (
            <Sun size={size} strokeWidth={2.2} className="theme-toggle__sun" />
          ) : (
            <Moon size={size} strokeWidth={2.2} fill="currentColor" className="theme-toggle__moon" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
