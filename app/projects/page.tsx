
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Projects() {
  const t = useTranslations("Projects");

  return (
    <section className="px-8 py-20 md:px-16 dark:bg-neutral-950 dark:text-white">

      <p className="text-xs tracking-[5px] text-gray-500">
        {t("subtitle")}
      </p>

      <h1 className="mt-6 text-6xl font-light md:text-8xl">
        {t("title")}
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-gray-500">
        {t("description")}
      </p>

      <div className="mt-16 border-t border-gray-300"></div>

      <div className="mt-16 grid items-center gap-12 md:grid-cols-2">

        <img
          src="/images/vila2.jpg"
          alt={t("villa")}
          className="h-[500px] w-full object-cover"
        />

        <div>

          <p className="text-sm tracking-[4px] text-gray-500">
            {t("category1")}
          </p>

          <h2 className="mt-5 text-5xl font-light">
            {t("villa")}
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-gray-500">
            {t("villaDescription")}
          </p>

          <div className="mt-8 border-t border-gray-300 pt-6">

            <p>
              {t("style")}: {t("modern")}
            </p>

            <p className="mt-3">
              {t("category")}: {t("residential")}
            </p>

            <p className="mt-3">
              {t("year")}: 2026
            </p>

          </div>

        </div>

      </div>

      <div className="mt-24 grid items-center gap-12 md:grid-cols-2">

        <div>

          <p className="text-sm tracking-[4px] text-gray-500">
            {t("category2")}
          </p>

          <h2 className="mt-5 text-5xl font-light">
            {t("house")}
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-gray-500">
            {t("houseDescription")}
          </p>

          <div className="mt-8 border-t border-gray-300 pt-6">

            <p>
              {t("style")}: {t("minimalism")}
            </p>

            <p className="mt-3">
              {t("category")}: {t("private")}
            </p>

            <p className="mt-3">
              {t("year")}: 2026
            </p>

          </div>

        </div>

        <img
          src="/images/vila3.jpg"
          alt={t("house")}
          className="h-[500px] w-full object-cover"
        />

      </div>

      <div className="mt-24">

        <img
          src="/images/vila4.jpg"
          alt={t("mountain")}
          className="h-[600px] w-full object-cover"
        />

        <p className="mt-8 text-sm tracking-[4px] text-gray-500">
          {t("category3")}
        </p>

        <h2 className="mt-5 text-5xl font-light">
          {t("mountain")}
        </h2>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-500">
          {t("mountainDescription")}
        </p>

      </div>

      <div className="mt-24 border-t border-gray-300 py-20 text-center">

        <p className="text-sm tracking-[5px] text-gray-500">
          {t("next")}
        </p>

        <h2 className="mt-6 text-5xl font-light md:text-6xl">
          {t("build")}
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-gray-500">
          {t("idea")}
        </p>

        <Link
          href="/contact"
          className="mt-8 inline-block bg-black px-10 py-4 text-white transition hover:bg-neutral-700 dark:bg-white dark:text-black"
        >
          {t("contact")} →
        </Link>

      </div>

    </section>
  );
}
