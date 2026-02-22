import React, { useEffect, useState } from "react";
import { MdOutlineSwapCalls } from "react-icons/md";
import { BsFillBarChartFill } from "react-icons/bs";
import { IoCard, IoArrowUpCircle } from "react-icons/io5";
import { FaAngleDown } from "react-icons/fa6";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

function MobileMenu({ showMenu, toggleMenu }) {
  const { t } = useTranslation();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 765);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 765);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleDropdown = (menu) =>
    setActiveDropdown(activeDropdown === menu ? null : menu);

  const handleMenuItemClick = () => {
    setActiveDropdown(null);
    if (isMobile) toggleMenu(false);
  };

  return (
    <ul
      className={`flex font-semibold text-lg text-[#ffffffa6] ${
        isMobile
          ? `fixed bottom-0 left-0 w-screen h-screen z-[100] bg-zinc-800 
            flex-col justify-center items-center gap-8 transition-all duration-500 ease-in-out
            ${showMenu ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`
          : `relative flex-row bg-transparent w-auto h-auto z-auto gap-6`
      }`}
      role="menubar"
      aria-label="Main navigation"
      aria-hidden={isMobile ? !showMenu : false}
    >
      <DropdownMenu
        title={t("trade")}
        menuKey="trade"
        activeDropdown={activeDropdown}
        toggleDropdown={toggleDropdown}
        isMobile={isMobile}
        handleMenuItemClick={handleMenuItemClick}
        items={[
          { link: "/", icon: <MdOutlineSwapCalls className="rotate-90 text-xl" />, label: t("swap") },
          { link: "/liquidity", icon: <BsFillBarChartFill />, label: t("limit") },
          { link: "/buy", icon: <IoCard />, label: t("buy") },
          { link: "/sell", icon: <IoArrowUpCircle />, label: t("sell") },
        ]}
      />

      <DropdownMenu
        title={t("explore")}
        menuKey="explore"
        activeDropdown={activeDropdown}
        toggleDropdown={toggleDropdown}
        isMobile={isMobile}
        handleMenuItemClick={handleMenuItemClick}
        items={[
          { link: "/tokens", icon: <MdOutlineSwapCalls className="rotate-90 text-xl" />, label: t("tokens") },
          { link: "/pool-analytics", icon: <BsFillBarChartFill />, label: t("pools") },
          { link: "/liquidity", icon: <IoArrowUpCircle />, label: t("transactions") },
        ]}
      />
    </ul>
  );
}

function DropdownMenu({
  title,
  menuKey,
  activeDropdown,
  toggleDropdown,
  isMobile,
  items,
  handleMenuItemClick,
}) {
  return (
    <li
      className="relative cursor-pointer flex flex-col items-center gap-2"
      onClick={() => isMobile && toggleDropdown(menuKey)}
      onMouseEnter={() => !isMobile && toggleDropdown(menuKey)}
      onMouseLeave={() => !isMobile && toggleDropdown(null)}
      role="none"
    >
      <button
        type="button"
        className="flex items-center gap-2"
        aria-haspopup="menu"
        aria-expanded={activeDropdown === menuKey}
        aria-controls={`${menuKey}-menu`}
        aria-label={`${title} menu`}
        onKeyDown={(e) => {
          // allow ArrowDown to open and focus first item
          if (e.key === "ArrowDown") {
            const menu = document.getElementById(`${menuKey}-menu`);
            const first = menu && menu.querySelector("a, button, [role='menuitem']");
            if (first) {
              // ensure dropdown is open before focusing
              if (isMobile) {
                // mobile toggles via parent click; call toggleDropdown to open
                toggleDropdown(menuKey);
              }
              first.focus();
              e.preventDefault();
            }
          }
        }}
      >
        {title}
        <FaAngleDown className="md:hidden" aria-hidden="true" />
      </button>

      <ul
        id={`${menuKey}-menu`}
        role="menu"
        aria-hidden={activeDropdown !== menuKey}
        className={`${
          isMobile
            ? `flex flex-col gap-1 w-full z-10 ${activeDropdown === menuKey ? "block" : "hidden"}`
            : `absolute bg-zinc-800 rounded-xl p-1 -left-10 flex flex-col gap-0.5 top-8 transition-all duration-300 ease-in-out z-10 ${
                activeDropdown === menuKey
                  ? "opacity-100 scale-100 visible"
                  : "opacity-0 scale-95 invisible"
              }`
        }`}
      >
        {items.map((item) => (
          <MenuItem
            key={item.label}
            {...item}
            onClick={handleMenuItemClick}
          />
        ))}
      </ul>
    </li>
  );
}

const MenuItem = ({ link, icon, label, onClick }) => (
  <li role="none">
    <Link
      to={link}
      onClick={onClick}
      role="menuitem"
      className="flex gap-2 items-center rounded-xl bg-zinc-900 pl-3 pr-14 py-3 text-base hover:bg-zinc-950 duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <span className="font-semibold text-xl" aria-hidden="true">
        {icon}
      </span>
      {label}
    </Link>
  </li>
);

export default MobileMenu;
