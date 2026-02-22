import React from "react";
import { useTranslation } from "react-i18next";
import { PiTelegramLogoLight, PiTwitterLogoLight } from "react-icons/pi";
import { Link } from "react-router-dom";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer
      className="flex pb-6 mt-10 flex-col justify-center items-center text-[#9CABBA]"
      role="contentinfo"
    >
      <nav aria-label="Footer navigation">
        <ul className="grid grid-cols-3 place-content-center gap-x-20 min-[320px]:gap-0 sm:grid-cols-3 md:gap-x-10 lg:gap-x-20 gap-y-7 text-sm lg:text-base">
          <li>
            <a
              href="https://www.linkedin.com/company/tpay-exchange/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("career")} (opens in new tab)`}
              className="hover:text-[#c3ccd5] duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {t("career")}
            </a>
          </li>
          <li>
            <a
              href="https://t.me/TPayDex"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("contact")} (opens in new tab)`}
              className="hover:text-[#c3ccd5] duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {t("contact")}
            </a>
          </li>
          <li>
            <Link
              to="/terms-of-use"
              aria-label={t("termsOfUse")}
              className="hover:text-[#c3ccd5] duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {t("termsOfUse")}
            </Link>
          </li>
        </ul>
      </nav>

      <div className="flex flex-col items-center mt-10">
        <div className="flex mb-6 justify-center items-center gap-10 text-2xl">
          <a
            href="https://x.com/exchangetpay"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="hover:scale-110 duration-300 hover:text-[#c3cfdc] focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <PiTwitterLogoLight />
          </a>
          <a
            href="https://t.me/TPayDex"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            className="hover:scale-110 duration-300 hover:text-[#c3cfdc] focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <PiTelegramLogoLight />
          </a>
        </div>

        <p className="text-base min-[320px]:text-xs md:text-base">
          {t("rightsReserved")}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
