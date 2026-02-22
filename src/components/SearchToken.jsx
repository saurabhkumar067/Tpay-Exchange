import React, { useState, useEffect, useRef } from "react";
import {
  IoSearchOutline,
  IoCopyOutline,
  IoCheckmarkOutline,
} from "react-icons/io5";
import { IoMdTrendingUp } from "react-icons/io";
import { BsThreeDots } from "react-icons/bs";
import { RiTokenSwapLine, RiSendPlaneFill } from "react-icons/ri";
import { FaShare } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { useTranslation } from "react-i18next";

function SearchToken({ setShowSearchToken }) {
  const { t } = useTranslation();

  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [openMenuIdx, setOpenMenuIdx] = useState(null);
  const [copiedIdx, setCopiedIdx] = useState(null);

  const wrapperRefs = useRef({});
  const closeTimerRef = useRef(null);
  const openMenuIdxRef = useRef(openMenuIdx);
  useEffect(() => {
    openMenuIdxRef.current = openMenuIdx;
  }, [openMenuIdx]);

  const individualTokens = [
    {
      image: "/assets/token icon/tether.png",
      title: "Tether",
      currency: "USDT",
      address: "0xdACjsdhfjsdfdskdnfsdfsljddns3384slslf1ec7",
    },
    {
      image: "/assets/token icon/usdc.png",
      title: "USDC",
      currency: "USDC",
      address: "0xdAC1jdjfnsognfis94nfosrfnwsori38i8928402ec9",
    },
    {
      image: "/assets/token icon/eth.png",
      title: "Ethereum",
      currency: "ETH",
      address: "",
    },
  ];

  const tokenPairs = [
    {
      image1: "/assets/token icon/tether.png",
      image2: "/assets/token icon/usdc.png",
      title1: "USDC",
      title2: "USDT",
      address: "0x8alsdkfjsdkfjsdfsdurnso932ldjfnsl92844e47",
      version: "v4",
      volume: "0.001%",
    },
    {
      image1: "/assets/token icon/eth.png",
      image2: "/assets/token icon/usdc.png",
      title1: "WETH",
      title2: "USDC",
      address: "0x7Dajfsklfjsoiurnsofw00480492493E8CE",
      version: "v3",
      volume: "0.005%",
    },
    {
      image1: "/assets/token icon/tether.png",
      image2: "/assets/token icon/eth.png",
      title1: "ETH",
      title2: "USDC",
      address: "0x3Danowjrosjfi20948woosjfo2oriw948E98E",
      version: "v4",
      volume: "0.05%",
    },
  ];

  useEffect(() => {
    const handleMouseDown = (ev) => {
      const currentOpen = openMenuIdxRef.current;
      if (currentOpen === null) return;
      const openWrapper = wrapperRefs.current[currentOpen];
      if (!openWrapper || !openWrapper.contains(ev.target)) {
        setOpenMenuIdx(null);
      }
    };
    const handleKey = (ev) => {
      if (ev.key === "Escape") setOpenMenuIdx(null);
    };
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const handleCopy = (address, idx) => {
    if (!address) return;
    navigator.clipboard.writeText(address);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const formatAddress = (address) => {
    if (!address) return "";
    return `${address.slice(0, 5)}...${address.slice(-5)}`;
  };

  return (
    <div
      className="absolute border border-zinc-600 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                    w-2/5 rounded-2xl overflow-hidden h-4/6 min-[320px]:w-[95%] min-[320px]:h-fit min-[320px]:top-3/5 md:w-4/5 lg:w-1/2 xl:w-2/5 xl:h-fit xl:top-1/2"
    >
      <div className="h-full w-full">
        <div className="flex justify-center items-center w-full py-2 px-4 bg-zinc-800 h-16 border-b border-zinc-600">
          <IoSearchOutline className="text-2xl text-zinc-400 font-bold" aria-hidden="true" />
          <input
            type="text"
            aria-label={t("searchPlaceholder")}
            className="outline-none border-none w-full h-full pl-2 placeholder:text-base placeholder:text-[#ffffffa6] font-semibold"
            placeholder="Search tokens and pools"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            type="button"
            className="bg-zinc-700 px-3 py-2 text-xl rounded-sm"
            aria-label={t("close")}
            onClick={() => setShowSearchToken(false)}
          >
            <RxCross2 aria-hidden="true" />
          </button>
        </div>

        <div className="bg-zinc-800 px-3 py-3">
          <div className="font-bold flex gap-4 ml-3">
            <button
              className={`${
                filter === "all"
                  ? "text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
              onClick={() => setFilter("all")}
            >
              {t("filters.all")}
            </button>
            <button
              className={`${
                filter === "tokens"
                  ? "text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
              onClick={() => setFilter("tokens")}
            >
              {t("filters.token")}
            </button>
            <button
              className={`${
                filter === "pools"
                  ? "text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
              onClick={() => setFilter("pools")}
            >
              {t("filters.pools")}
            </button>
          </div>

          <div className="max-h-95 overflow-y-auto pr-2 custom-scroll">
            {(filter === "all" || filter === "tokens") && (
              <div>
                <div className=" mt-2 mb-4 font-semibold text-zinc-400 flex items-center gap-2">
                  <IoMdTrendingUp aria-hidden="true" /> {t("tokens24.byVolume")}
                </div>

                {individualTokens
                  .filter(
                    (token) =>
                      token.title
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                      token.currency
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase())
                  )
                  .map((token, idx) => {
                    return (
                      <div
                        key={idx}
                        className="group relative flex items-center justify-between gap-3 mt-5 duration-300 hover:bg-zinc-900 px-3 py-2 rounded-xl"
                      >
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 rounded-full overflow-hidden">
                            <img
                              src={token.image}
                              alt={token.title}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div>
                            <h2 className="font-semibold text-lg leading-6">
                              {token.title}
                            </h2>
                            <div className="flex items-center gap-2 text-sm">
                              <h4 className="font-semibold text-zinc-400 uppercase">
                                {token.currency}
                              </h4>
                              <p className="text-zinc-500 font-semibold">
                                {formatAddress(token.address)}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div
                          className="relative"
                          ref={(el) => {
                            if (el) {
                              wrapperRefs.current[idx] = el;
                            } else {
                              delete wrapperRefs.current[idx];
                            }
                          }}
                          onMouseEnter={() => {
                            if (closeTimerRef.current) {
                              clearTimeout(closeTimerRef.current);
                              closeTimerRef.current = null;
                            }
                          }}
                          onMouseLeave={() => {
                            if (closeTimerRef.current)
                              clearTimeout(closeTimerRef.current);
                            closeTimerRef.current = setTimeout(() => {
                              setOpenMenuIdx(null);
                              closeTimerRef.current = null;
                            }, 150);
                          }}
                        >
                          <button
                            type="button"
                            aria-haspopup="menu"
                            aria-expanded={openMenuIdx === idx}
                            className={`hover:border p-1 rounded-md border-zinc-600 text-zinc-400 ${
                              openMenuIdx === idx ? "" : "hidden group-hover:block"
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (closeTimerRef.current) {
                                clearTimeout(closeTimerRef.current);
                                closeTimerRef.current = null;
                              }
                              setOpenMenuIdx(openMenuIdx === idx ? null : idx);
                            }}
                          >
                            <BsThreeDots aria-hidden="true" />
                          </button>

                          {openMenuIdx === idx && (
                            <div className="absolute right-0 top-10 z-10 w-48 bg-zinc-800 border border-zinc-600 py-3 px-2 rounded-2xl flex flex-col shadow-xl transition-all">
                              <div role="menu" aria-label={t("actions.menu")}>
                                <button
                                  type="button"
                                  role="menuitem"
                                  disabled={!token.address}
                                  aria-disabled={!token.address}
                                  className={`flex items-center gap-2 font-semibold px-3 py-2 rounded-xl duration-200 ${
                                    token.address
                                      ? "hover:bg-zinc-900"
                                      : "text-zinc-500"
                                  }`}
                                  onClick={() => {
                                    if (!token.address) return;
                                    handleCopy(token.address, idx);
                                    setOpenMenuIdx(null);
                                  }}
                                >
                                  {copiedIdx === idx ? (
                                    <>
                                      <IoCheckmarkOutline className="text-green-500" aria-hidden="true" />
                                      <span>{t("actions.addressCopied")}</span>
                                    </>
                                  ) : (
                                    <>
                                      <IoCopyOutline aria-hidden="true" />
                                      <span>{t("actions.copyAddress")}</span>
                                    </>
                                  )}
                                </button>

                                <button
                                  type="button"
                                  role="menuitem"
                                  className="flex items-center gap-2 font-semibold px-3 py-2 rounded-xl hover:bg-zinc-900"
                                  onClick={() => setOpenMenuIdx(null)}
                                >
                                  <RiTokenSwapLine aria-hidden="true" />
                                  <span>{t("actions.swap")}</span>
                                </button>

                                <button
                                  type="button"
                                  role="menuitem"
                                  className="flex items-center gap-2 font-semibold px-3 py-2 rounded-xl hover:bg-zinc-900"
                                  onClick={() => setOpenMenuIdx(null)}
                                >
                                  <RiSendPlaneFill aria-hidden="true" />
                                  <span>{t("actions.send")}</span>
                                </button>

                                <button
                                  type="button"
                                  role="menuitem"
                                  className="flex items-center gap-2 font-semibold px-3 py-2 rounded-xl hover:bg-zinc-900"
                                  onClick={() => setOpenMenuIdx(null)}
                                >
                                  <FaShare aria-hidden="true" />
                                  <span>{t("actions.share")}</span>
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}

            {(filter === "all" || filter === "pools") && (
              <div>
                <div className="mt-8 mb-4 font-semibold text-zinc-400 flex items-center gap-2">
                  <IoMdTrendingUp /> {t("pools24.byVolume")}
                </div>
                {tokenPairs
                  .filter(
                    (pair) =>
                      pair.title1
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                      pair.title2
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase())
                  )
                  .map((pair, idx) => (
                    <div
                      key={idx}
                      className="group relative flex items-center justify-between gap-3 mt-5 duration-300 hover:bg-zinc-900 px-3 py-2 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full overflow-hidden flex">
                          <img
                            src={pair.image1}
                            alt={pair.title1}
                            className="h-full  object-cover w-1/2"
                          />
                          <img
                            src={pair.image2}
                            alt={pair.title2}
                            className="h-full  object-cover w-1/2"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h2 className="font-semibold text-lg leading-6">
                              {pair.title1}/{pair.title2}
                            </h2>
                            <div className="flex justify-center text-xs font-bold gap-2">
                              <p className="bg-zinc-600 px-2 py-0.5 rounded-sm text-zinc-400">
                                {pair.version}
                              </p>
                              <p className="bg-zinc-600 px-2 py-0.5 rounded-sm text-zinc-400">
                                {pair.volume}
                              </p>
                            </div>
                          </div>
                          <p className="text-sm text-zinc-400 font-semibold">
                            {pair.address}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-haspopup="menu"
                        aria-label={t("actions.openMenu")}
                        className="hidden group-hover:block hover:border p-1 rounded-md border-zinc-600 text-zinc-400"
                      >
                        <BsThreeDots aria-hidden="true" />
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchToken;
