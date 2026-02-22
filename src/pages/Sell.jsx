import React from "react";
import SwapCard from "../components/SwapCard";
import { useTranslation } from "react-i18next";

function Sell() {
  const { t } = useTranslation();

  return (
    <div className="h-full w-full xl:mt-14">
      <section
        aria-labelledby="sell-heading"
        aria-describedby="sell-desc"
        className="flex flex-col justify-center items-center h-[85vh] md:h-full lg:h-[85vh] lg:gap-3 xl:h-full"
      >
        <div className="text-center text-5xl font-semibold min-[320px]:text-3xl xl:text-5xl tracking-wide">
          <h1 id="sell-heading">
            <span className="block">{t("sellAnytime")},</span>
            <span className="block">{t("anywhere")}</span>
          </h1>
        </div>

        <div aria-labelledby="swap-heading" className="w-[37%] min-[320px]:w-full lg:mb-6">
          <h2 id="swap-heading" className="sr-only">
            Swap widget
          </h2>
          <SwapCard />
        </div>

        <div className="w-1/3 text-center md:w-1/2 xl:w-1/3 min-[320px]:w-[90%]">
          <p id="sell-desc" className="font-semibold text-[#ffffffa6] w-full text-center text-sm md:text-base">
            {t("marketplaceDescriptionSell")}
          </p>
        </div>
      </section>
    </div>
  );
}

export default Sell;
