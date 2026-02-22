import React, { useEffect, useState } from "react";
import { IoReorderThreeOutline, IoSettingsOutline } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { FaCaretDown } from "react-icons/fa6";
import Logo from "/assets/logo.png";
import DropdownMenu from "./DropdownList";
import SearchBar from "./SearchBar";
import MobileMenu from "./MobileMenu";
import { GlobalPreferences } from "./GlobalPreferencesProps";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Navbar({ handleSearchToken ,setShowSearchToken}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [toggle, setToggle] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  const [legalToggle, setLegalToggle] = useState(false);

  const [isHovered, setIsHovered] = useState(false);

  const handleLegalToggle = () => setLegalToggle((prev) => !prev);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const showMenu = toggle || windowWidth >= 765;
  const showToggleIcon = windowWidth < 765;

  const handleSettingRedirect = () => {
    navigate("/setting");
  };
  
  // language switching handled in GlobalPreferences or DropdownMenu

  const handleConnectWalletRedirect = () => {
    navigate("/connect-wallet");
  };

  return (
    <nav className="flex justify-between items-center py-1 px-3 min-[320px]:pb-3 min-[320px]:px-0 min-[320px]:pt-3 sm:px-3 lg:pt-0 xl:py-1 xl:px-3">
      <div className="flex items-center gap-1 w-1/3 md:w-1/2 md:gap-10 xl:w-1/3 min-[320px]:gap-5 xl:gap-10 relative">
        <button
          type="button"
          className="relative w-1/2 sm:w-1/3 md:w-1/5"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          aria-haspopup="menu"
          aria-expanded={isHovered}
          aria-label={t("openSiteMenu") || "Open site menu"}
        >
          <div className="flex items-center cursor-pointer">
            <img src={Logo} alt="Logo" />
            <span className="text-gray-400 group-hover:text-gray-100 ml-1">
              <FaCaretDown aria-hidden="true" />
            </span>
          </div>

          {isHovered && (
            <DropdownMenu
              isHovered={isHovered}
              legalToggle={legalToggle}
              handleLegalToggle={handleLegalToggle}
            />
          )}
        </button>

        {showToggleIcon && (
          <button
            type="button"
            className="text-3xl text-zinc-400 relative z-[1000]"
            onClick={() => setToggle((prev) => !prev)}
            aria-label={toggle ? t("closeNavigation") || "Close navigation" : t("openNavigation") || "Open navigation"}
            aria-pressed={toggle}
          >
            {toggle ? <RxCross2 aria-hidden="true" /> : <IoReorderThreeOutline aria-hidden="true" />}
          </button>
        )}

        <MobileMenu showMenu={showMenu} toggleMenu={(val) => setToggle(val)} />
      </div>

      <div className="w-2/3 flex justify-between items-center min-[320px]:justify-end min-[320px]:gap-7  md:gap-3 md:justify-end xl:justify-between xl:gap-0 min-[425px]:w-1/2 sm:w-1/3 md:w-1/2 xl:w-2/3">
        <SearchBar onClick={handleSearchToken} setShowSearchToken={setShowSearchToken} />

        <div className="w-1/3 flex justify-end gap-8 md:w-fit md:gap-5 xl:gap-8 xl:w-1/3 min-[320px]:gap-5 items-center">
          <button
            aria-label="Open settings"
            onClick={handleSettingRedirect}
            className="border border-zinc-600 bg-[#293038] px-4 py-2 rounded-lg font-bold min-[320px]:hidden md:block cursor-pointer"
          >
            <IoSettingsOutline />
          </button>

          <GlobalPreferences />

          <button
            type="button"
            onClick={handleConnectWalletRedirect}
            className="bg-[#508dc7] cursor-pointer py-1.5 text-sm font-bold tracking-wide px-4 rounded-xl min-[320px]:mr-2 duration-200 hover:bg-[#306ea9]"
            aria-label={t("connectWallet") || "Connect wallet"}
          >
            {t("connect")}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
