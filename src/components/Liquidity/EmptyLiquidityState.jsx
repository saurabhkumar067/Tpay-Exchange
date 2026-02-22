import React from "react";
import { useTranslation } from "react-i18next";

function EmptyLiquidityState() {
  const { t } = useTranslation();
  return (
    <div
      className="text-center mx-auto w-full flex flex-col justify-center items-center my-10"
      role="region"
      aria-labelledby="empty-liquidity-title"
    >
      <img
        src="/assets/liquidity box.png"
        alt=""
        aria-hidden="true"
        className="w-1/3 rounded-3xl object-cover h-[300px] min-[320px]:w-full min-[320px]:h-[180px] min-[320px]:rounded-xl sm:w-2/3 sm:h-[250px] lg:w-1/3 lg:h[300px]"
      />
      <div className="mt-5">
        <h4 id="empty-liquidity-title" className="font-bold text-xl min-[320px]:text-base sm:text-xl">
          {t("emptyLiquidity.title")}
        </h4>
        <p className="mt-2 mb-6 min-[320px]:text-sm min-[320px]:mb-4 sm:mb-6 sm:text-base">
          {t("emptyLiquidity.description")}
        </p>
        <button
          type="button"
          aria-label={t("emptyLiquidity.button")}
          className="bg-[#293038] py-3 px-5 rounded-xl hover:bg-[#3b4146] duration-200 cursor-pointer min-[320px]:py-2 min-[320px]:px-4 min-[320px]:text-xs min-[320px]:rounded-lg sm:py-3 sm:px-5 sm:rounded-xl sm:text-base"
        >
          {t("emptyLiquidity.button")}
        </button>
      </div>
    </div>
  );
}

export default EmptyLiquidityState;
