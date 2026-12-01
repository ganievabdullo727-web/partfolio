
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function About() {
  const t = useTranslations("About");

  return (
    <div className="dark:bg-neutral-950 dark:text-white">

      <section className="px-8 py-20 md:px-16">

        <p className="text-xs tracking-[5px] text-gray-500">
          {t("subtitle")}
        </p>

        <h1 className="mt-6 text-6xl font-light md:text-8xl">
          {t("title")}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-500">
          {t("description")}
        </p>

        <img
          src="/images/vila4.jpg"
          alt={t("architecture")}
          className="mt-12 h-[550px] w-full object-cover"
        />

      </section>

      <section className="grid gap-12 px-8 py-16 md:grid-cols-2 md:px-16">

        <div>
          <p className="text-xs tracking-[4px] text-gray-500">
            {t("philosophy")}
          </p>

          <h2 className="mt-5 text-5xl font-light">
            {t("better")}
          </h2>
        </div>

        <div>
          <p className="text-lg leading-relaxed text-gray-500">
            {t("text1")}
          </p>

          <p className="mt-6 text-lg leading-relaxed text-gray-500">
            {t("text2")}
          </p>
        </div>

      </section>

      <section className="mx-8 border-y border-gray-300 py-16 md:mx-16">

        <div className="grid gap-12 text-center md:grid-cols-3">

          <div>
            <h2 className="text-6xl font-light">01</h2>

            <p className="mt-4 text-gray-500">
              {t("simplicity")}
            </p>
          </div>

          <div>
            <h2 className="text-6xl font-light">02</h2>

            <p className="mt-4 text-gray-500">
              {t("quality")}
            </p>
          </div>

          <div>
            <h2 className="text-6xl font-light">03</h2>

            <p className="mt-4 text-gray-500">
              {t("innovation")}
            </p>
          </div>

        </div>

      </section>

      <section className="px-8 py-24 md:px-16">

        <p className="text-xs tracking-[4px] text-gray-500">
          {t("work")}
        </p>

        <h2 className="mt-5 text-5xl font-light">
          {t("expertise")}
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">

          <div className="border border-gray-300 p-8">

            <p className="text-gray-500">01</p>

            <h3 className="mt-12 text-3xl">
              {t("architecture")}
            </h3>

            <p className="mt-5 leading-relaxed text-gray-500">
              {t("architectureText")}
            </p>

          </div>

          <div className="border border-gray-300 p-8">

            <p className="text-gray-500">02</p>

            <h3 className="mt-12 text-3xl">
              {t("interior")}
            </h3>

            <p className="mt-5 leading-relaxed text-gray-500">
              {t("interiorText")}
            </p>

          </div>

          <div className="border border-gray-300 p-8">

            <p className="text-gray-500">03</p>

            <h3 className="mt-12 text-3xl">
              {t("concept")}
            </h3>

            <p className="mt-5 leading-relaxed text-gray-500">
              {t("conceptText")}
            </p>

          </div>

        </div>

      </section>

      <section className="bg-neutral-900 px-8 py-24 text-center text-white dark:bg-neutral-800">

        <p className="text-xs tracking-[5px] text-gray-400">
          {t("together")}
        </p>

        <h2 className="mt-6 text-5xl font-light md:text-7xl">
          {t("future")}
        </h2>

        <Link
          href="/contact"
          className="mt-10 inline-block bg-white px-10 py-4 text-black hover:bg-gray-200"
        >
          {t("contact")} →
        </Link>

      </section>

    </div>
  );
}
