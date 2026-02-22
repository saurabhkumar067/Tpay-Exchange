import { useState, useRef, useEffect } from "react";
import { BsThreeDots } from "react-icons/bs";
import { MdSunny } from "react-icons/md";
import { FaMoon, FaChevronRight } from "react-icons/fa6";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { IoSettingsOutline } from "react-icons/io5";
import { IoNotificationsOutline } from "react-icons/io5";

export const GlobalPreferences = (initialTheme = "auto") => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(initialTheme);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const { t, i18n } = useTranslation();

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setLangMenuOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("lang", lng);
    setLangMenuOpen(false);
  };
  const handleSettingRedirect = () => {
    navigate("/setting");
  };
  const handleNotificationsRedirect = () => {
    navigate("/notifications");
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="cursor-pointer"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls="global-preferences-menu"
        aria-label={t("openPreferences") || "Open preferences"}
      >
        <BsThreeDots aria-hidden="true" />
      </button>

      <div
        id="global-preferences-menu"
        role="menu"
        aria-labelledby="global-preferences-heading"
        tabIndex={-1}
        className={`absolute z-10 top-10 -right-10 border border-zinc-700 bg-zinc-900 px-3 py-2 rounded-xl w-full transition-all duration-300 ease-in-out transform min-[320px]:-right-24 ${
          isOpen
            ? "opacity-100 scale-100 visible"
            : "opacity-0 scale-95 invisible"
        } min-[320px]:w-[250px] xl:w-[350px]`}
      >
        <div className="flex justify-between items-center min-[320px]:gap-2 md:gap-0">
          <h3 id="global-preferences-heading" className="text-xl font-semibold items-center min-[320px]:text-base xl:text-xl">
            {t("globalPreferences")}
          </h3>

          <button
            type="button"
            aria-label={t("openSettings") || "Open settings"}
            onClick={handleSettingRedirect}
            className="border border-zinc-600 bg-[#293038] px-4 py-2 rounded-lg font-bold md:hidden cursor-pointer min-[320px]:text-sm min-[320px]:px-3 min-[320px]:py-1 min-[320px]:rounded-sm"
          >
            <IoSettingsOutline aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={t("openNotifications") || "Open notifications"}
            onClick={handleNotificationsRedirect}
            className="border border-zinc-600 bg-[#293038] px-4 py-2 rounded-lg font-bold cursor-pointer min-[320px]:text-sm min-[320px]:px-3 min-[320px]:py-1 min-[320px]:rounded-sm xl:text-lg"
          >
            <IoNotificationsOutline aria-hidden="true" />
          </button>
        </div>

        <div className="flex gap-5 justify-center items-center my-4 min-[320px]:my-2 xl:my-4">
          <h4 className="text-zinc-400 font-semibold min-[320px]:text-sm xl:text-base">
            {t("theme")}
          </h4>

          <div className="relative w-full max-w-xs mx-auto">
            <div className={`toggle-indicator ${active}`} />

            <ul className="flex items-center justify-around w-full py-1 rounded-full border border-zinc-700 bg-transparent relative z-10" role="radiogroup" aria-label={t("theme") || "Theme"}>
              <li>
                <button
                  type="button"
                  className="font-semibold py-1.5 rounded-full z-20 min-[320px]:text-xs xl:text-base"
                  onClick={() => setActive("auto")}
                  aria-pressed={active === "auto"}
                  aria-label={t("themeAuto") || "Auto theme"}
                >
                  Auto
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="text-xl text-white font-semibold rounded-full z-20 min-[320px]:text-sm xl:text-xl pointer-events-none"
                  onClick={() => setActive("sun")}
                  aria-pressed={active === "sun"}
                  aria-label={t("themeLight") || "Light theme"}
                >
                  <MdSunny aria-hidden="true" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="text-xl text-white font-semibold rounded-full z-20 min-[320px]:text-sm xl:text-xl pointer-events-none"
                  onClick={() => setActive("moon")}
                  aria-pressed={active === "moon"}
                  aria-label={t("themeDark") || "Dark theme"}
                >
                  <FaMoon aria-hidden="true" />
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex justify-between items-center relative">
          <h4 className="text-zinc-400 font-semibold min-[320px]:text-sm xl:text-base">
            {t("language")}
          </h4>

          <button
            aria-haspopup="menu"
            aria-expanded={langMenuOpen}
            onClick={() => setLangMenuOpen((prev) => !prev)}
            className="font-semibold flex justify-center items-center gap-2 min-[320px]:text-xs xl:text-base cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            {i18n.language === "en"
              ? t("english")
              : i18n.language === "fr"
              ? t("french")
              : t("spanish")}
            <FaChevronRight
              className={`transition-transform ${
                langMenuOpen ? "rotate-90" : ""
              }`}
            />
          </button>

          {langMenuOpen && (
            <ul
              role="menu"
              className="absolute right-0 top-11 bg-zinc-800 border border-zinc-700 rounded-md p-2 z-50 text-sm shadow-lg transition-all duration-200"
            >
              {[
                { code: "en", label: t("english") },
                { code: "fr", label: t("french") },
                { code: "es", label: t("spanish") },
              ].map(({ code, label }) => (
                <li key={code}>
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={i18n.language === code}
                    onClick={() => changeLanguage(code)}
                    className={`px-3 py-1 rounded w-full text-left ${
                      i18n.language === code
                        ? "bg-zinc-700 text-white"
                        : "hover:bg-zinc-700 text-gray-300"
                    }`}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
