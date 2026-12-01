
"use client";

import { useTheme } from "next-themes";

export default function ThemeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme();

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch theme"
      className="relative isolate flex cursor-pointer items-center rounded-full border border-neutral-200 bg-neutral-100 p-1 transition-colors duration-500 dark:border-neutral-700 dark:bg-neutral-800"
    >

      <span className="absolute bottom-1 left-1 top-1 w-10 rounded-full bg-white shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:translate-x-full dark:bg-neutral-600" />

      <span className="relative z-10 flex h-10 w-10 items-center justify-center">

        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="text-neutral-900 transition-all duration-500 dark:rotate-90 dark:text-neutral-500"
        >
          <circle cx="12" cy="12" r="4" />

          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="M5 5l1.5 1.5" />
          <path d="M17.5 17.5L19 19" />
          <path d="M5 19l1.5-1.5" />
          <path d="M17.5 6.5L19 5" />

        </svg>

      </span>

      <span className="relative z-10 flex h-10 w-10 items-center justify-center">

        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-neutral-400 transition-all duration-500 dark:-rotate-12 dark:text-white"
        >
          <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />

        </svg>

      </span>

    </button>
  );
}
