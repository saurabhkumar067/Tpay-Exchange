import React from "react";
import { useTranslation } from "react-i18next";

function LiquidityTableHeader() {
  const { t } = useTranslation();
  return (
    <div
      role="row"
      aria-label={t("liquidityTable.header") || "Liquidity table header"}
      className="bg-[#1C2126] rounded-t-xl px-4 py-3 flex items-center min-[320px]:text-xs min-[320px]:w-[150%] min-[320px]:py-6 sm:py-6 sm:text-sm sm:w-full lg:py-3 sm:px-4"
    >
      <h4 role="columnheader" className="text-start 80 min-[320px]:w-[18%] sm:w-[20%]">
        {t("liquidityTable.pairs")}
      </h4>
      <h4 role="columnheader" className="text-center 60 min-[320px]:w-[15%] sm:w-[15%]">
        {t("liquidityTable.myShare")}
      </h4>
      <h4 role="columnheader" className="text-center 60 min-[320px]:w-[28%] sm:w-[30%]">
        {t("liquidityTable.totalLiquidity")}
      </h4>
      <h4 role="columnheader" className="text-center 50 min-[320px]:w-[15%] sm:w-[10%]">
        {t("liquidityTable.apr")}
      </h4>
      <h4 role="columnheader" className="text-center 55 min-[320px]:w-[24%] sm:w-[34%]">
        {t("liquidityTable.earnedFees")}
      </h4>
    </div>
  );
}

export default LiquidityTableHeader;
