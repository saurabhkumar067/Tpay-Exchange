import React from "react";
import { useTranslation } from "react-i18next";
import { IoSearch } from "react-icons/io5";

function SearchBar({ onClick, isOpen = false }) {
  const { t } = useTranslation();
  return (
    <div className="w-1/2 md:w-fit xl:w-1/2" role="search" aria-label={t("searchRegion") || "Site search"}>
      <button
        className="border border-zinc-600 flex justify-between items-center w-full py-2 bg-zinc-800 rounded-full cursor-pointer 
        min-[320px]:bg-transparent min-[320px]:border-none md:w-fit md:px-2 xl:border xl:bg-zinc-800 xl:px-4 xl:w-full 
        focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label={t("searchPlaceholder")}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={onClick}
      >
        <div className="flex justify-center items-center">

        <IoSearch className="text-xl text-zinc-400 font-bold max-[1025px]:text-2xl" aria-hidden="true" />
        <span className="pl-2 text-lg text-[#ffffffa6] font-semibold xl:block min-[320px]:hidden">
          {t("searchPlaceholder")}
        </span>
        </div>

        <span className="bg-zinc-700 px-2 pb-1 text-xs rounded-sm xl:block min-[320px]:hidden" aria-hidden="true">
          /
        </span>
      </button>
    </div>
  );
}

export default SearchBar;
