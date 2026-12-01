
"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();

  const [language, setLanguage] = useState(locale);

  function changeLanguage(value: string) {
    setLanguage(value);

    document.cookie = `locale=${value}; path=/; max-age=31536000`;

    router.refresh();
  }

  return (
    <div className="relative isolate flex rounded-full bg-neutral-100 p-1 dark:bg-neutral-800">

      <div
        className="absolute bottom-1 left-1 top-1 w-12 rounded-full bg-black transition-transform duration-500 ease-[cubic-bezier(0.34,1.2,0.64,1)] dark:bg-white"
        style={{
          transform:
            language === "tg"
              ? "translateX(0px)"
              : language === "ru"
              ? "translateX(48px)"
              : "translateX(96px)",
        }}
      />

      <button
        type="button"
        onClick={() => changeLanguage("tg")}
        className={`relative z-10 w-12 cursor-pointer py-2.5 text-sm transition-colors duration-500 ${
          language === "tg"
            ? "text-white dark:text-black"
            : "text-neutral-500"
        }`}
      >
        TJ
      </button>

      <button
        type="button"
        onClick={() => changeLanguage("ru")}
        className={`relative z-10 w-12 cursor-pointer py-2.5 text-sm transition-colors duration-500 ${
          language === "ru"
            ? "text-white dark:text-black"
            : "text-neutral-500"
        }`}
      >
        RU
      </button>

      <button
        type="button"
        onClick={() => changeLanguage("en")}
        className={`relative z-10 w-12 cursor-pointer py-2.5 text-sm transition-colors duration-500 ${
          language === "en"
            ? "text-white dark:text-black"
            : "text-neutral-500"
        }`}
      >
        EN
      </button>

    </div>
  );
}
