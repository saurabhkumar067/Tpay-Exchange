import React, { useState, useEffect, useRef, useId } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { IoMdTrendingUp } from "react-icons/io";
import { useTranslation } from "react-i18next";

function SelectTokens({ onSelect }) {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const listId = useId();

  const [individualTokens] = useState([
    {
      id: "tether",
      name: "Tether",
      symbol: "USDT",
      icon: "https://assets.coingecko.com/coins/images/325/large/Tether.png",
    },
    {
      id: "usd-coin",
      name: "USD Coin",
      symbol: "USDC",
      icon: "https://assets.coingecko.com/coins/images/6319/large/USD_Coin_icon.png",
    },
    {
      id: "ethereum",
      name: "Ethereum",
      symbol: "ETH",
      icon: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
    },
    {
      id: "wrapped-bitcoin",
      name: "Wrapped Bitcoin",
      symbol: "WBTC",
      icon: "https://assets.coingecko.com/coins/images/7598/large/wrapped_bitcoin_wbtc.png",
    },
    {
      id: "uniswap",
      name: "Uniswap",
      symbol: "UNI",
      icon: "https://assets.coingecko.com/coins/images/12504/large/uniswap-uni.png",
    },
    {
      id: "binancecoin",
      name: "BNB",
      symbol: "BNB",
      icon: "https://assets.coingecko.com/coins/images/825/large/binance-coin-logo.png",
    },
    {
      id: "chainlink",
      name: "Chainlink",
      symbol: "LINK",
      icon: "https://assets.coingecko.com/coins/images/877/large/chainlink-new-logo.png",
    },
    {
      id: "matic-network",
      name: "Polygon",
      symbol: "MATIC",
      icon: "https://assets.coingecko.com/coins/images/4713/large/polygon.png",
    },
    {
      id: "arbitrum",
      name: "Arbitrum",
      symbol: "ARB",
      icon: "https://assets.coingecko.com/coins/images/16547/large/photo_2023-03-29_21.47.00.jpeg",
    },
    {
      id: "optimism",
      name: "Optimism",
      symbol: "OP",
      icon: "https://assets.coingecko.com/coins/images/25244/large/Optimism.png",
    },
    {
      id: "avalanche-2",
      name: "Avalanche",
      symbol: "AVAX",
      icon: "https://assets.coingecko.com/coins/images/12559/large/coin-round-red.png",
    },
    {
      id: "tron",
      name: "Tron",
      symbol: "TRX",
      icon: "https://assets.coingecko.com/coins/images/1094/large/tron-logo.png",
    },
    {
      id: "dai",
      name: "Dai",
      symbol: "DAI",
      icon: "https://assets.coingecko.com/coins/images/9956/large/4943.png",
    },
    {
      id: "shiba-inu",
      name: "Shiba Inu",
      symbol: "SHIB",
      icon: "https://assets.coingecko.com/coins/images/11939/large/shiba.png",
    },
    {
      id: "dogecoin",
      name: "Dogecoin",
      symbol: "DOGE",
      icon: "https://assets.coingecko.com/coins/images/5/large/dogecoin.png",
    },
    {
      id: "aave",
      name: "Aave",
      symbol: "AAVE",
      icon: "https://assets.coingecko.com/coins/images/12645/large/AAVE.png",
    },
    {
      id: "the-graph",
      name: "The Graph",
      symbol: "GRT",
      icon: "https://assets.coingecko.com/coins/images/13397/large/Graph_Token.png",
    },
    {
      id: "render-token",
      name: "Render",
      symbol: "RNDR",
      icon: "https://assets.coingecko.com/coins/images/11636/large/rndr.png",
    },
    {
      id: "maker",
      name: "Maker",
      symbol: "MKR",
      icon: "https://assets.coingecko.com/coins/images/1364/large/Mark_Maker.png",
    },
    {
      id: "cosmos",
      name: "Cosmos",
      symbol: "ATOM",
      icon: "https://assets.coingecko.com/coins/images/1481/large/cosmos_hub.png",
    },
  ]);

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);
  const optionRefs = useRef([]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        if (onSelect) onSelect(undefined);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onSelect]);

  useEffect(() => {
    // focus the search input when the dropdown opens
    if (searchRef.current) searchRef.current.focus();

    const handleKey = (e) => {
      if (e.key === "Escape") {
        if (onSelect) onSelect(undefined);
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onSelect]);

  const filteredTokens = individualTokens.filter(
    (token) =>
      token.name.toLowerCase().includes(search.toLowerCase()) ||
      token.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      ref={dropdownRef}
      className="z-10 h-fit w-[300px] absolute border-zinc-600 border top-1/2 left-1/2  -translate-x-1/2 -translate-y-1/2 bg-zinc-700 rounded-2xl overflow-hidden  "
    >
      <div className="h-full w-full">
        <div className="flex justify-center items-center w-full py-2 px-4 bg-zinc-800 cursor-pointer h-16 border-b border-zinc-600">
              <IoSearchOutline className="text-2xl text-zinc-400 font-bold" aria-hidden="true" />
          <input
            ref={searchRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="outline-none border-none w-full h-full pl-2 placeholder:text-base placeholder:text-[#ffffffa6] font-semibold bg-transparent"
            placeholder={t("searchTokens") || "Search tokens"}
            aria-label={t("searchTokens") || "Search tokens"}
            aria-controls={listId}
          />
          <div className="bg-zinc-700 px-2 pb-1 text-xs rounded-sm">/</div>
        </div>

        <div className="bg-zinc-800 px-3 py-3">
          <div className="max-h-95 overflow-y-auto pr-2 custom-scroll">
            <div>
              <div className="mt-2 mb-4 font-semibold text-zinc-400 flex items-center gap-2">
                <IoMdTrendingUp />
                {t("All Tokens")}
              </div>

              {filteredTokens.map((token, idx) => (
                <button
                  key={token.id}
                  ref={(el) => (optionRefs.current[idx] = el)}
                  type="button"
                  role="option"
                  aria-selected={false}
                  onClick={() => onSelect && onSelect(token)}
                  onKeyDown={(e) => {
                    // allow Enter/Space via button (native) and handle Arrow navigation
                    if (e.key === "ArrowDown") {
                      const next = optionRefs.current[idx + 1];
                      if (next) next.focus();
                      e.preventDefault();
                    } else if (e.key === "ArrowUp") {
                      const prev = optionRefs.current[idx - 1];
                      if (prev) prev.focus();
                      e.preventDefault();
                    }
                  }}
                  className="group relative flex items-center justify-between gap-3 mt-5 duration-300 hover:bg-zinc-900 px-3 py-2 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full overflow-hidden">
                      <img
                        src={token.icon}
                        alt={token.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="flex flex-col items-start">
                      <h2 className="font-semibold text-lg leading-6">
                        {token.name}
                      </h2>
                      <h4 className="font-semibold text-zinc-400 uppercase text-sm">
                        {token.symbol}
                      </h4>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SelectTokens;
