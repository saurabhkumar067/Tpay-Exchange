import React, { useState } from "react";
import {
  LiquidityRow,
  LiquidityTableHeader,
  EmptyLiquidityState,
} from "../components/Liquidity";
import { useTranslation } from "react-i18next";

function LiquidityPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("yourLiquidity");
  const liquidityData = [
    {
      pair: "ETH/BTC",
      share: "10%",
      totalLiquidity: "$100,000",
      apr: "5%",
      earnedFees: "$500",
    },
    {
      pair: "SOL/USDT",
      share: "8%",
      totalLiquidity: "$80,000",
      apr: "4%",
      earnedFees: "$320",
    },
    {
      pair: "ADA/BNB",
      share: "12%",
      totalLiquidity: "$120,000",
      apr: "6%",
      earnedFees: "$720",
    },
  ];

  return (
    <div className="px-32 py-10 min-[320px]:px-6 min-[320px]:py-4 lg:px-32 lg:py-10">
      <div>
        <h1 className="text-3xl font-bold min-[320px]:text-lg sm:text-2xl lg:text-3xl">
          {t("liquidity.title")}
        </h1>
        <p className="text-[#9CABBA] mt-2 mb-6 min-[320px]:text-sm sm:text-base">
          {t("liquidity.description")}
        </p>
      </div>

      {/* Accessible tabs for filtering liquidity views */}
  <div className="flex gap-12 font-semibold border-b border-[#9CABBA] min-[320px]:gap-6 sm:gap-12" role="tablist" aria-label="Liquidity tabs">
        {/* Your Liquidity tab */}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "yourLiquidity"}
          aria-controls="yourLiquidity-panel"
          onClick={() => setActiveTab("yourLiquidity")}
          className={`pb-3 cursor-pointer min-[320px]:text-sm sm:text-base ${
            activeTab === "yourLiquidity" ? "border-b-4" : ""
          }`}
        >
          {t("liquidity.tabs.yourLiquidity")}
        </button>

        {/* Overview tab */}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "overview"}
          aria-controls="overview-panel"
          onClick={() => setActiveTab("overview")}
          className={`pb-3 cursor-pointer border-[#9cabba] hover:text-[#ffffff] duration-200 min-[320px]:text-sm sm:text-base ${
            activeTab === "overview" ? "border-b-4 text-white" : "text-[#9CABBA]"
          }`}
        >
          {t("liquidity.tabs.overview")}
        </button>
      </div>

      <EmptyLiquidityState />

      {/* Tab panels */}
      <div>
        <div
          id="yourLiquidity-panel"
          role="tabpanel"
          hidden={activeTab !== "yourLiquidity"}
          aria-labelledby="yourLiquidity-tab"
        >
          {liquidityData.length > 0 && (
            <div>
              <h3 className="text-xl font-bold min-[320px]:font-semibold sm:font-bold">
                {t("liquidity.positions")}
              </h3>
              <div className="mt-5 border border-[#3B4754] rounded-xl min-[320px]:overflow-x-scroll sm:overflow-hidden">
                <LiquidityTableHeader />
                <div className="bg-transparent">
                  {liquidityData.map((item, index) => (
                    <LiquidityRow key={index} {...item} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div
          id="overview-panel"
          role="tabpanel"
          hidden={activeTab !== "overview"}
          aria-labelledby="overview-tab"
        >
          {/* Overview content could go here; for now reuse positions content */}
          <p className="text-[#9CABBA] mt-2">{t("liquidity.overviewPlaceholder")}</p>
        </div>
      </div>
    </div>
  );
}

export default LiquidityPage;
