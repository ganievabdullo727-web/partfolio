
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("Home");

  return (
    <div>

      <section className="relative flex min-h-[85vh] items-center bg-[url('/images/portfoliyo1.jpg')] bg-cover bg-center">

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative px-8 text-white md:px-16">

          <p className="mb-6 text-xs tracking-[5px]">
            {t("subtitle")}
          </p>

          <h1 className="max-w-4xl text-5xl font-medium leading-tight md:text-7xl">
            {t("title")}
          </h1>

          <p className="mt-6 max-w-md text-lg text-gray-200">
            {t("description")}
          </p>

          <Link
            href="/projects"
            className="mt-8 inline-block bg-white px-8 py-4 text-black transition duration-300 hover:bg-gray-200"
          >
            {t("button")} →
          </Link>

        </div>

      </section>

      <section className="px-8 py-20 md:px-16 dark:bg-neutral-950 dark:text-white">

        <p className="mb-4 text-xs tracking-[4px] text-gray-500">
          {t("portfolio")}
        </p>

        <h2 className="mb-10 text-4xl font-light">
          {t("selected")}
        </h2>

        <div className="grid gap-10 md:grid-cols-2">

          <div>

            <img
              src="/images/AdectArchitecture.jpg"
              alt={t("villa")}
              className="h-[400px] w-full object-cover"
            />

            <h3 className="mt-5 text-2xl">
              {t("villa")}
            </h3>

            <p className="mt-2 text-gray-500">
              {t("residential")} — 2026
            </p>

          </div>

          <div>

            <img
              src="/images/vila.jpg"
              alt={t("house")}
              className="h-[400px] w-full object-cover"
            />

            <h3 className="mt-5 text-2xl">
              {t("house")}
            </h3>

            <p className="mt-2 text-gray-500">
              {t("minimalism")} — 2026
            </p>

          </div>

        </div>

      </section>

    </div>
  );
}
