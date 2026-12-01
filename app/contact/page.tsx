
import { useTranslations } from "next-intl";

export default function Contact() {
  const t = useTranslations("Contact");
  const header = useTranslations("Header");

  return (
    <div className="dark:bg-neutral-950 dark:text-white">

      <section className="px-8 py-20 md:px-16">

        <p className="text-xs tracking-[5px] text-gray-500">
          {t("subtitle")}
        </p>

        <h1 className="mt-6 text-6xl font-light md:text-8xl">
          {t("title")}
        </h1>

        <p className="mt-6 max-w-xl text-lg text-gray-500">
          {t("description")}
        </p>

        <div className="mt-16 grid gap-16 border-t border-gray-300 pt-16 md:grid-cols-2">

          <div>

            <h2 className="text-4xl font-light">
              {t("touch")}
            </h2>

            <div className="mt-10">
              <p className="text-sm text-gray-500">
                {t("email")}
              </p>

              <p className="mt-3 text-2xl">
                hello@forma.example
              </p>
            </div>

            <div className="mt-10">
              <p className="text-sm text-gray-500">
                {t("location")}
              </p>

              <p className="mt-3 text-2xl">
                {t("city")}
              </p>
            </div>

            <div className="mt-10">
              <p className="text-sm text-gray-500">
                {t("hours")}
              </p>

              <p className="mt-3 text-xl">
                {t("days")}
              </p>

              <p className="mt-2 text-gray-500">
                09:00 — 18:00
              </p>
            </div>

            <div className="mt-10 flex gap-8">
              <span>Instagram</span>
              <span>Telegram</span>
            </div>

          </div>

          <div>

            <h2 className="mb-8 text-4xl font-light">
              {t("message")}
            </h2>

            <div className="flex flex-col gap-6">

              <input
                type="text"
                placeholder={t("name")}
                className="w-full border-b border-gray-400 bg-transparent p-4 outline-none"
              />

              <input
                type="email"
                placeholder={t("mail")}
                className="w-full border-b border-gray-400 bg-transparent p-4 outline-none"
              />

              <input
                type="text"
                placeholder={t("project")}
                className="w-full border-b border-gray-400 bg-transparent p-4 outline-none"
              />

              <textarea
                placeholder={t("text")}
                rows={5}
                className="w-full resize-none border-b border-gray-400 bg-transparent p-4 outline-none"
              />

              <button
                type="button"
                className="bg-black px-8 py-5 text-white transition hover:bg-neutral-700 dark:bg-white dark:text-black"
              >
                {t("button")} →
              </button>

            </div>

          </div>

        </div>

      </section>

      <section className="relative flex min-h-[500px] items-center justify-center bg-[url('/images/vila6.jpg')] bg-cover bg-center">

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative px-8 text-center text-white">

          <p className="text-xs tracking-[5px]">
            FORMA / {header("studio")}
          </p>

          <h2 className="mt-6 text-5xl font-light md:text-7xl">
            {t("creating")}
            <br />
            {t("inspiring")}
          </h2>

        </div>

      </section>

    </div>
  );
}
