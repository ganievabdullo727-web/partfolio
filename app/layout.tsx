
import type { Metadata } from "next";
import Link from "next/link";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { ThemeProvider } from "next-themes";
import LanguageSwitcher from "./components/LanguageSwitcher";
import ThemeSwitcher from "./components/ThemeSwitcher";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORMA | Architecture",
  description: "Modern architecture portfolio",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const t = await getTranslations("Header");
  const footer = await getTranslations("Footer");

  return (
    <html lang={locale} suppressHydrationWarning>

      <body className="bg-white text-black transition-colors duration-500 dark:bg-neutral-950 dark:text-white">

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >

          <NextIntlClientProvider>

            <header className="flex flex-wrap items-center justify-between gap-6 border-b border-neutral-200 bg-white px-8 py-6 transition-colors duration-500 md:px-16 dark:border-neutral-800 dark:bg-neutral-950">

              <Link href="/">

                <h1 className="text-3xl font-light tracking-[8px]">
                  FORMA
                </h1>

                <p className="text-[10px] tracking-[3px]">
                  {t("studio")}
                </p>

              </Link>

              <nav className="flex flex-wrap gap-8 text-sm">

                <Link
                  href="/"
                  className="transition-opacity duration-300 hover:opacity-50"
                >
                  {t("home")}
                </Link>

                <Link
                  href="/projects"
                  className="transition-opacity duration-300 hover:opacity-50"
                >
                  {t("projects")}
                </Link>

                <Link
                  href="/about"
                  className="transition-opacity duration-300 hover:opacity-50"
                >
                  {t("about")}
                </Link>

                <Link
                  href="/contact"
                  className="transition-opacity duration-300 hover:opacity-50"
                >
                  {t("contact")}
                </Link>

              </nav>

              <div className="flex items-center gap-5">

                <LanguageSwitcher />

                <ThemeSwitcher />

              </div>

            </header>

            <main className="min-h-screen">
              {children}
            </main>

            <footer className="flex flex-wrap items-center justify-between gap-6 border-t border-neutral-200 bg-white px-8 py-8 transition-colors duration-500 md:px-16 dark:border-neutral-800 dark:bg-neutral-950">

              <h2 className="text-2xl tracking-[6px]">
                FORMA
              </h2>

              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                © 2026 {footer("text")}
              </p>

              <div className="flex gap-6 text-sm">
                <span>Instagram</span>
                <span>Telegram</span>
              </div>

            </footer>

          </NextIntlClientProvider>

        </ThemeProvider>

      </body>

    </html>
  );
}
