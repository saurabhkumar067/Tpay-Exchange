import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import SparklineChart from "../components/SparklineChart";

function PoolAnalytics() {
  const { t } = useTranslation();
  const [timeframe, setTimeframe] = useState("1W");

  const pools = [
    { key: "poolAna.liquidity", value: "1,234,567" },
    { key: "poolAna.volume24h", value: "1,234,567" },
    { key: "poolAna.volume7d", value: "1,234,567" },
    { key: "poolAna.apr", value: "1,234,567" },
  ];
  const userContributions = [
    { key: "poolAna.yourShare", value: "5%" },
    { key: "poolAna.liquidityProvided", value: "$61,728" },
    { key: "poolAna.feesEarned", value: "$2,500" },
    { key: "poolAna.impermanentLoss", value: "-$500" },
  ];
  const data = [
    [
      { day: "Mon", value: 120 },
      { day: "Tue", value: 200 },
      { day: "Wed", value: 150 },
      { day: "Thu", value: 250 },
      { day: "Fri", value: 180 },
      { day: "Sat", value: 300 },
      { day: "Sun", value: 220 },
    ],
    [
      { day: "Mon", value: 300 },
      { day: "Tue", value: 100 },
      { day: "Wed", value: 150 },
      { day: "Thu", value: 200 },
      { day: "Fri", value: 230 },
      { day: "Sat", value: 280 },
      { day: "Sun", value: 300 },
    ],
    [
      { day: "Mon", value: 180 },
      { day: "Tue", value: 150 },
      { day: "Wed", value: 250 },
      { day: "Thu", value: 300 },
      { day: "Fri", value: 230 },
      { day: "Sat", value: 280 },
      { day: "Sun", value: 300 },
    ],
  ];

  const historicals = [
    {
      key: "poolAna.liquidityOverTime",
      value: "$1,234,546",
      percentage: 2.5,
      days: "poolAna.last7days",
      chart: <SparklineChart data={data[0]} />,
    },
    {
      key: "poolAna.volumeOverTime",
      value: "$350,000",
      percentage: 5,
      days: "poolAna.last7days",
      chart: <SparklineChart data={data[1]} />,
    },
    {
      key: "poolAna.aprOverTime",
      value: "12.5%",
      percentage: -1.2,
      days: "poolAna.last7days",
      chart: <SparklineChart data={data[2]} />,
    },
  ];
  return (
    <div className="px-44 py-10 min-[320px]:px-6 min-[320px]:py-4 lg:px-16 lg:py-10 xl:px-44">
      <div>
        <h1 className="text-3xl font-bold min-[320px]:text-2xl min-[320px]:text-center sm:text-start md:text-3xl">
          {t("poolAna.title")}
        </h1>
        <p className="text-[#9CABBA] mt-2 mb-10 min-[320px]:text-center sm:text-start">
          {t("poolAna.subtitle")}
        </p>
      </div>
      <div>
        <h3 className="font-bold text-lg min-[320px]:hidden md:block">
          {t("poolAna.overview")}
        </h3>
        <div className="cards grid grid-cols-4 gap-x-16 mt-5 min-[320px]:grid-cols-1 min-[320px]:gap-x-0 min-[320px]:gap-y-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-5 lg:grid-cols-4 lg:gap-y-0 xl:gap-x-16">
          {pools.map((pool, idx) => (
            <div key={idx} className="card bg-[#293038] rounded-xl py-6 pl-8">
              <h4 className="tracking-wide mb-1 min-[320px]:text-sm sm:text-base">
                {t(pool.key)}
              </h4>
              <p className="font-bold text-2xl min-[320px]:text-xl sm:text-2xl">
                ${pool.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="charts mt-12 mb-12">
        <h3 className="font-bold text-lg">{t("poolAna.historical")}</h3>
        <div>
          {/* timeframe controls made keyboard accessible */}
          <ul role="tablist" aria-label={t("poolAna.timeframe")} className="flex gap-x-8 font-semibold border-b border-[#9CABBA] text-sm mt-5 mb-8">
            {[
              { id: "1D", label: "1D" },
              { id: "1W", label: "1W" },
              { id: "1M", label: "1M" },
              { id: "1Y", label: "1Y" },
            ].map((tf) => (
              <li key={tf.id} className="ml-4">
                <button
                  type="button"
                  role="tab"
                  aria-selected={timeframe === tf.id}
                  onClick={() => setTimeframe(tf.id)}
                  className={`pb-3 tracking-wider ${timeframe === tf.id ? 'border-b-4' : 'text-[#9CABBA] border-b-4 border-transparent hover:text-[#ffffff]'}`}
                >
                  {tf.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="cards grid grid-cols-3 gap-x-2 min-[320px]:grid-cols-1 min-[320px]:gap-x-0 min-[320px]:gap-y-5 lg:grid-cols-3 lg:gap-y-0 xl:gap-x-2">
            {historicals.map((historical, idx) => {
              const storeValue = historical.percentage;

              return (
                <div
                  key={idx}
                  className="card xl:rounded-xl min-[320px]:border-b min-[320px]:rounded-none min-[320px]:border-[#b7a9a9] lg:border-none"
                >
                  <h4 className="tracking-wide mb-1 text-sm">
                    {t(historical.key)}
                  </h4>
                  <p className="font-bold text-3xl min-[320px]:text-2xl xl:text-3xl">
                    {historical.value}
                  </p>
                  <p className="text-[#9CABBA] mt-1 text-sm">
                    {t(historical.days)}{" "}
                    <span
                      className={
                        storeValue > 1 ? "text-[#0AD95C]" : "text-[#FA6138]"
                      }
                    >
                      {storeValue}%
                    </span>
                  </p>
                  <div className="w-full h-50 mt-10">
                    {/* screen-reader summary for chart */}
                    <p className="sr-only">{t(historical.key) + " chart showing " + historical.percentage + "% change over " + timeframe}</p>
                    {/* mark the visual chart as decorative for AT */}
                    <div aria-hidden="true">{historical.chart}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-bold text-lg">{t("poolAna.contributions")}</h3>
        <div className="cards grid grid-cols-4 gap-x-16 mt-5 min-[320px]:grid-cols-1 min-[320px]:gap-x-0 min-[320px]:gap-y-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-5 lg:grid-cols-4 lg:gap-y-0 xl:gap-x-16">
          {userContributions.map((contribution, idx) => (
            <div key={idx} className="card bg-[#293038] rounded-xl py-6 px-8">
              <h4 className="tracking-wide mb-1 min-[320px]:text-sm sm:text-base">
                {t(contribution.key)}
              </h4>
              <p className="font-bold text-2xl min-[320px]:text-xl sm:text-2xl">
                {contribution.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-bold text-lg mt-10">{t("poolAna.composition")}</h3>
        <div className="mt-4">
          <h4 className="min-[320px]:text-sm sm:text-base">
            {t("poolAna.tokenRatio")}
          </h4>
          <p className="font-bold text-3xl mt-1 mb-4 min-[320px]:text-xl sm:text-3xl">
            50/50
          </p>
          <p className="text-[#9CABBA] text-sm">
            {t("poolAna.current")} <span className="text-[#0AD95C]">+1.0%</span>
          </p>
          <div className="flex gap-x-7 mt-4 ">
            <div>
              <div className="bg-[#293038] border-t-2 border-[#757575] w-16 h-50 "></div>
              <h5 className="text-[#9CABBA] text-center mt-3">
                {t("poolAna.tokenA")}
              </h5>
            </div>
            <div>
              <div className="bg-[#293038] border-t-2 border-[#757575] w-16 h-50 "></div>
              <h5 className="text-[#9CABBA] text-center mt-3">
                {t("poolAna.tokenB")}
              </h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PoolAnalytics;
