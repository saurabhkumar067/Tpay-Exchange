import React from "react";
import { FaGithub, FaDiscord } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { IoIosArrowDown } from "react-icons/io";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const DropdownMenu = ({ isHovered, legalToggle, handleLegalToggle }) => {
  const { t } = useTranslation();
  return (
    <div
      className={`absolute top-24 left-0 border border-zinc-700 bg-zinc-900 px-6 py-4 rounded-xl w-1/2 transition-all duration-300 ease-in-out transform flex flex-col items-start ${
        isHovered
          ? "opacity-100 scale-100 visible"
          : "opacity-0 scale-95 invisible"
      } min-[320px]:w-[200px] min-[320px]:z-100 min-[320px]:top-18 min-[320px]:left-2 md:top-20 xl:top-24`}
    >
      <div>
        <h4 className="text-md font-semibold mb-3 min-[320px]:text-base xl:text-lg">
          {t("Company")}
        </h4>
        <ul className="text-gray-400 font-medium flex flex-col gap-1 min-[320px]:text-sm xl:text-base items-start">
          <li className="hover:text-gray-600 cursor-pointer duration-300">
            <Link to="/">{t("About")}</Link>
          </li>
          <li className="hover:text-gray-600 cursor-pointer duration-300">
            <Link to="https://www.linkedin.com/company/tpay-exchange/">{t("Careers")}</Link>
          </li>
          
        </ul>
      </div>
      <div>
        <h4 className="text-md font-semibold mb-3 mt-5 min-[320px]:text-base xl:text-lg text-start">
          <Link to="/">{t("protocol")}</Link>
        </h4>
        <ul className="text-gray-400 font-medium flex flex-col gap-1 min-[320px]:text-sm xl:text-base">
          
          <li className="hover:text-gray-600 cursor-pointer duration-300">
            <Link to="/">{t("developers")}</Link>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="text-md font-semibold mb-3 mt-5 min-[320px]:text-base xl:text-lg">
          <Link to="/">{t("needhelp")}</Link>
        </h4>
        <ul className="text-gray-400 font-medium flex flex-col gap-1 min-[320px]:text-sm xl:text-base items-start">
          
          <li className="hover:text-gray-600 cursor-pointer duration-300">
            <Link to="/">{t("contactus")}</Link>
          </li>
        </ul>
      </div>
      <div className="border-t border-zinc-700 my-7 pt-7 min-[320px]:my-5 min-[320px]:pt-5 xl:pt-7 xl:my-7 ">
        <ul className="flex items-center gap-8 text-xl min-[320px]:text-lg xl:text-xl ">
          <li className="cursor-pointer hover:scale-110 duration-200 hover:text-green-600">
            <Link to="/">
            <FaGithub />
            </Link>
          </li>
          <li className="cursor-pointer hover:scale-110 duration-200 hover:text-blue-400">
            <Link to="/">
            <BsTwitterX />
            </Link>
          </li>
          <li className="cursor-pointer hover:scale-110 duration-200 hover:text-blue-600">
            <Link to="https://discord.gg/frVWwFWT">
            <FaDiscord />
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <div
          className="text-xs font-semibold text-gray-400 flex items-center gap-2 cursor-pointer"
          onClick={handleLegalToggle}
          aria-expanded={legalToggle}
        >
          {t("legalPrivacy")}

          <IoIosArrowDown
            className={`transition-transform ${
              legalToggle ? "rotate-180" : ""
            }`}
          />
        </div>
        {legalToggle && (
          <ul
            className={`text-gray-400 font-semibold mt-3 flex flex-col gap-2 text-xs transition-all duration-200 items-start ${
              legalToggle
                ? "max-h-40 opacity-100"
                : "max-h-0 opacity-0 overflow-hidden"
            }`}
          >
            <li className="hover:text-[#508DC7] cursor-pointer duration-200">
              <Link to="/">{t("yourPrivacyChoices")}</Link>
            </li>
            <li className="hover:text-[#508DC7] cursor-pointer duration-200">
              <Link to="/">{t("privacyPolicy")}</Link>
            </li>
            <li className="hover:text-[#508DC7] cursor-pointer duration-200">
              <Link to="/terms-of-use">{t("termsOfService")}</Link>
            </li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default DropdownMenu;
