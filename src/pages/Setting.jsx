import React, { useState } from "react";
import { VscPercentage } from "react-icons/vsc";
import { IoTimeOutline } from "react-icons/io5";
import { useTranslation } from "react-i18next";
import { BsArrowLeft } from "react-icons/bs";
import { useNavigate, useNavigation } from "react-router-dom";

function Setting() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [theme, setTheme] = useState("dark");

  const handleRedirctSetting = () => {
    navigate(-1)    
  }
  return (  
    <div className="px-32 py-10 min-[320px]:px-6 min-[320px]:py-4 lg:px-32 lg:py-10">
      <div className="min-[320px]:flex min-[320px]:justify-between min-[320px]:items-center">
        <button
          type="button"
          className="md:hidden"
          aria-label={t("settings.back")}
          onClick={handleRedirctSetting}
        >
          <BsArrowLeft aria-hidden="true" />
        </button>
        <h1 className="text-3xl font-bold min-[320px]:text-lg md:text-3xl">
          {t("settings.title")}
        </h1>
        <span className="md:hidden"></span>
      </div>

      <div className="">
        <div className="my-7">
          <h3 className="text-lg font-bold">
            {t("settings.slippageTolerance")}
          </h3>
          <div className="flex border border-[#3B4754] bg-[#1C2126] w-1/3 py-3 pl-4 pr-2 mt-3 my-auto rounded-md min-[320px]:w-full md:w-1/2 xl:w-1/3">
            <label htmlFor="slippage" className="sr-only">
              {t("settings.slippageTolerance")}
            </label>
            <input
              id="slippage"
              name="slippage"
              inputMode="decimal"
              type="text"
              step="0.1"
              min="0"
              max="100"
              aria-describedby="slippage-desc"
              className="bg-transparent w-full h-full border-none outline-none"
            />
            <span className="text-[#9CABBA] text-xl" aria-hidden="true">
              <VscPercentage />
            </span>
          </div>
          <p className="text-[#9CABBA] mt-3 mb-6 text-sm min-[320px]:text-xs md:text-sm">
            {t("settings.slippageDesc")}
          </p>
        </div>
        <div className="my-7">
          <h3 className="text-lg font-bold">
            {t("settings.transactionDeadline")}
          </h3>
          <div className="flex border border-[#3B4754] bg-[#1C2126] w-1/3 py-3 pl-4 pr-2 mt-3 my-auto rounded-md min-[320px]:w-full md:w-1/2 xl:w-1/3">
            <label htmlFor="deadline" className="sr-only">
              {t("settings.transactionDeadline")}
            </label>
            <input
              id="deadline"
              name="deadline"
              type="text"
              min="0"
              aria-describedby="deadline-desc"
              className="bg-transparent w-full h-full border-none outline-none"
            />
            <span className="text-[#9CABBA] text-xl" aria-hidden="true">
              <IoTimeOutline />
            </span>
          </div>
          <p className="text-[#9CABBA] mt-3 mb-6 text-sm min-[320px]:text-xs md:text-sm">
            {t("settings.transactionDeadlineDesc")}.
          </p>
        </div>
        <div className="my-7">
          <h3 className="text-lg font-bold">
            {t("settings.interfaceLanguage")}
          </h3>
          <div className=" border border-[#3B4754] bg-[#1C2126] w-1/3 py-1 pl-4 pr-2 mt-3 my-auto rounded-md min-[320px]:w-full md:w-1/2 xl:w-1/3">
            <label htmlFor="language" className="sr-only">
              {t("settings.interfaceLanguage")}
            </label>
            <input
              id="language"
              name="language"
              type="text"
              aria-label={t("settings.interfaceLanguage")}
              className="bg-transparent w-full h-full border-none outline-none"
            />
          </div>
        </div>
        <div className="my-7">
          <h3 className="text-lg font-bold">{t("settings.theme")}</h3>
          <div className="mt-3 flex gap-4 min-[320px]:w-full">
            <button
              type="button"
              onClick={() => setTheme("dark")}
              aria-pressed={theme === "dark"}
              className={`border border-[#3B4754] py-2 px-4 rounded-lg min-[320px]:w-1/2 md:w-fit ${
                theme === "dark" ? "bg-[#0D80F2]" : "bg-transparent"
              }`}
            >
              {t("settings.dark")}
            </button>
            <button
              type="button"
              onClick={() => setTheme("light")}
              aria-pressed={theme === "light"}
              className={`border border-[#3B4754] py-2 px-4 rounded-lg min-[320px]:w-1/2 md:w-fit pointer-events-none ${
                theme === "light" ? "bg-[#0D80F2]" : "bg-transparent"
              }`}
            >
              {t("settings.light")}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-end">
        <button type="button" className="text-xl font-bold bg-[#0D80F2] px-6 py-2 rounded-lg min-[320px]:w-full md:w-fit" aria-label={t("settings.save")}>
          {t("settings.save")}
        </button>
      </div>
    </div>
  );
}

export default Setting;
