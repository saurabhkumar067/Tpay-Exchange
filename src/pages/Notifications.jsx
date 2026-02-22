import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FaCheckCircle,
  FaBullhorn,
  FaInfoCircle,
  FaTimesCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { HiMenu } from "react-icons/hi";

function Notifications() {
  const { t } = useTranslation();

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "notification.tabs.transactions",
      icon: <FaCheckCircle className="text-green-400 text-lg" />,
      title: "notification.sample.swapSuccess",
      time: "5 minutes ago",
      action: "notification.sample.viewTransaction",
      href: "/liquidity",
    },
    {
      id: 2,
      type: "notification.tabs.governance",
      icon: <FaBullhorn className="text-blue-400 text-lg" />,
      title: "notification.sample.newProposal",
      time: "10 minutes ago",
      action: "notification.sample.goToProposal",
      href: "/",
    },
    {
      id: 3,
      type: "notification.tabs.systemAlerts",
      icon: <FaInfoCircle className="text-yellow-400 text-lg" />,
      title: "notification.sample.poolUpdate",
      time: "Yesterday",
    },
    {
      id: 4,
      type: "notification.tabs.transactions",
      icon: <FaTimesCircle className="text-red-400 text-lg" />,
      title: "notification.sample.swapFailed",
      time: "2 days ago",
      action: "notification.sample.viewTransaction",
      href: "/liquidity",
    },
  ]);

  const [activeTab, setActiveTab] = useState("notification.tabs.all");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleClearAll = () => {
    setNotifications([]);
  };

  const filteredNotifications =
    activeTab === "notification.tabs.all"
      ? notifications
      : notifications.filter((n) => n.type === activeTab);

  const tabs = [
    "notification.tabs.all",
    "notification.tabs.transactions",
    "notification.tabs.governance",
    "notification.tabs.systemAlerts",
    "notification.tabs.promotions",
  ];

  return (
    <div className="px-44 py-10 min-[320px]:px-6 min-[320px]:py-4 lg:px-16 lg:py-10 xl:px-44">
      <h1 className="text-3xl font-bold min-[320px]:text-2xl min-[320px]:text-center sm:text-start md:text-4xl">
        {t("notification.title")}
      </h1>

      <div className="relative">
        <div className="sm:hidden flex justify-end pr-3 mt-6">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? t("notification.closeMenu") : t("notification.openMenu")}
            aria-expanded={menuOpen}
            type="button"
          >
            <HiMenu className="text-2xl text-white" aria-hidden="true" />
          </button>
        </div>

        <ul
          className="hidden sm:flex flex-wrap gap-4 sm:gap-x-8 font-semibold border-b border-[#9CABBA] text-sm mt-10 mb-8 px-2 sm:px-5"
          role="tablist"
          aria-label={t("notification.tabs")}
        >
          {tabs.map((key) => (
            <li key={key} className="">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === key}
                onClick={() => setActiveTab(key)}
                className={`tracking-wider ${
                  activeTab === key
                    ? "border-b-4 border-white text-white px-2 pb-2"
                    : "text-[#9CABBA] border-b-4 border-transparent hover:text-white px-2"
                }`}
              >
                {t(key)}
              </button>
            </li>
          ))}
        </ul>

        {menuOpen && (
          <ul className="absolute top-6 right-3 bg-[#2b2828] rounded-lg shadow-lg p-4 flex flex-col gap-3 z-10 sm:hidden">
            {tabs.map((key) => (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab(key);
                    setMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-md ${
                    activeTab === key
                      ? "bg-white text-black font-semibold"
                      : "text-[#9CABBA] hover:bg-gray-700 hover:text-white"
                  }`}
                >
                  {t(key)}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Announce current count to screen reader users */}
      <div aria-live="polite" className="sr-only">
        {t("notification.count", { count: filteredNotifications.length })}
      </div>

      {filteredNotifications.length > 0 ? (
        <div className="space-y-4">
          {filteredNotifications.map((n) => (
            <div
              key={n.id}
              className="flex justify-between items-center p-4 rounded-lg bg-[#1f1f1f] hover:bg-[#2a2a2a] transition gap-3"
            >
              <div className="flex items-center gap-5">
                {React.isValidElement(n.icon)
                  ? React.cloneElement(n.icon, { 'aria-hidden': true })
                  : n.icon}
                <div>
                  <h3 className="font-medium text-base min-[320px]:text-sm min-[425px]:text-base">
                    {t(n.title)}
                  </h3>
                  <p className="text-sm text-gray-400 min-[320px]:text-xs min-[425px]:text-sm">
                    {n.time}
                  </p>
                </div>
              </div>
              {n.action && (
                <Link
                  to={n.href}
                  className="text-sm text-[#CFCBCB] cursor-pointer hover:underline min-[320px]:text-xs min-[425px]:text-sm"
                  aria-label={`${t(n.action)} - ${t(n.title)}`}
                >
                  {t(n.action)}
                </Link>
              )}
            </div>
          ))}

          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={() => setNotifications([])}
              className="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600 text-sm"
              aria-label={t("notification.markAllAsRead")}
            >
              {t("notification.markAllAsRead")}
            </button>
            <button
              type="button"
              onClick={handleClearAll}
              className="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600 text-sm"
              aria-label={t("notification.clearAll")}
            >
              {t("notification.clearAll")}
            </button>
          </div>
        </div>
      ) : (
        <p className="text-gray-400">{t("notification.noNotificationsAvailable")}</p>
      )}
    </div>
  );
}

export default Notifications;
