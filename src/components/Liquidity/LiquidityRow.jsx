import React from "react";
import { useTranslation } from "react-i18next";

function LiquidityRow({ pair, share, totalLiquidity, apr, earnedFees }) {
  const { t } = useTranslation();
  return (
    <ul
      role="row"
      aria-label={`Liquidity row for ${pair || t("liquidityRow.noPair")}`}
      className="border-t border-[#E5E8EB] flex px-4 py-6 items-center min-[320px]:text-xs min-[320px]:w-[150%] sm:w-full sm:text-sm lg:text-base"
    >
      <li role="cell" className="w-80 min-[320px]:w-[18%] sm:w-[20%]">
        {pair || t("liquidityRow.noPair")}
      </li>
      <li role="cell" className="text-center w-60 text-[#9CABBA] min-[320px]:w-[15%] sm:w-[15%]">
        {share || t("liquidityRow.noShare")}
      </li>
      <li role="cell" className="text-center w-60 text-[#9CABBA] min-[320px]:w-[28%] sm:w-[30%]">
        {totalLiquidity || t("liquidityRow.noLiquidity")}
      </li>
      <li role="cell" className="text-center w-50 text-[#9CABBA] min-[320px]:w-[15%] sm:w-[10%]">
        {apr || t("liquidityRow.noApr")}
      </li>
      <li role="cell" className="text-center w-55 text-[#9CABBA] min-[320px]:w-[24%] sm:w-[34%]">
        {earnedFees || t("liquidityRow.noFees")}
      </li>
    </ul>
  );
}

export default LiquidityRow;
