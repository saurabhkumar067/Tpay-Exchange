import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import { useTranslation } from "react-i18next";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex flex-col items-center justify-start h-full mt-12 text-white px-4" role="main">
        <h1 className="text-6xl font-bold">404</h1>
        <p className="mt-2 text-white text-center">{t("notFound.title")}</p>

        <Link
          to="/"
          className="mt-6 px-6 py-2 bg-[#0D80F2] rounded-lg hover:bg-[#589de2] transition"
          aria-label={t("notFound.goToHomePage")}
        >
          {t("notFound.goToHomePage")}
        </Link>

        <div className="mt-8 w-full max-w-md space-y-3 flex flex-col text-center">
          <a
            href="https://t.me/TPayDex"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full px-4 py-2 bg-[#293038] rounded-lg hover:bg-[#424b54] transition"
            aria-label={`${t("notFound.faqHelp")} (opens in new tab)`}
          >
            {t("notFound.faqHelp")}
          </a>

          <Link
            to="/"
            className="w-full px-4 py-2 bg-[#293038] rounded-lg hover:bg-[#424b54] transition"
            aria-label={t("notFound.docs")}
          >
            {t("notFound.docs")}
          </Link>

          <Link
            to="/"
            className="w-full px-4 py-2 bg-[#293038] rounded-lg hover:bg-[#424b54] transition"
            aria-label={t("notFound.search")}
          >
            {t("notFound.search")}
          </Link>
        </div>
      </main>
    </>
  );
}
