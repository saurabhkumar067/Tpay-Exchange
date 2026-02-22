import React, { useState, useEffect } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { FiArrowDown } from "react-icons/fi";
import ETH from "/assets/ETH.png";
import { useTranslation } from "react-i18next";
import SelectTokens from "./Tokens/SelectTokens";
import { useNavigate } from "react-router-dom";

function SwapCard() {
  const { t } = useTranslation();
    const navigate = useNavigate();

  const [sellAmount, setSellAmount] = useState("");
  const [buyAmount, setBuyAmount] = useState("");

  const [sellToken, setSellToken] = useState({
    symbol: "ETH",
    id: "ethereum",
    icon: ETH,
  });
  const [buyToken, setBuyToken] = useState({
    symbol: "USDT",
    id: "tether",
    icon: ETH,
  });

  const [openSelector, setOpenSelector] = useState(null);
  const [price, setPrice] = useState(null);
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  //

    useEffect(() => {
    // Check if wallet is connected
    async function checkWallet() {
      if (window.ethereum) {
        const accounts = await window.ethereum.request({ method: "eth_accounts" });
        setIsWalletConnected(accounts && accounts.length > 0);
      }
    }
    checkWallet();
  }, []);

  async function handleGetStarted() {
    if (!isWalletConnected) {
      navigate("/connect-wallet"); // redirect to connect page
    } else {
      console.log("Wallet connected, continue swap logic...");
      // You can add swap logic here
    }
  }
  //

  useEffect(() => {
    async function fetchPrice() {
      try {
        if (!sellToken?.id || !buyToken?.id) return;
        const res = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${
            sellToken.id
          }&vs_currencies=${buyToken.symbol.toLowerCase()}`
        );
        const data = await res.json();
        setPrice(data[sellToken.id]?.[buyToken.symbol.toLowerCase()] || null);
      } catch (err) {
        console.error("Error fetching price:", err);
      }
    }

    fetchPrice();
  }, [sellToken, buyToken]);

  useEffect(() => {
    if (price && sellAmount) {
      setBuyAmount((parseFloat(sellAmount) * price).toFixed(4));
    } else {
      setBuyAmount("");
    }
  }, [sellAmount, price]);

  const handleSelectToken = (side) => {
    setOpenSelector((prev) => (prev === side ? null : side));
  };

  const handleSwap = () => {
    const tempToken = sellToken;
    setSellToken(buyToken);
    setBuyToken(tempToken);

    const tempAmount = sellAmount;
    setSellAmount(buyAmount);
    setBuyAmount(tempAmount);
  };

  return (
    <div className="bg-[#1F1F1F] w-1/3 rounded-2xl h-[50vh] p-2 my-6 sm:w-[70%] md:w-3/5 md:my-4 md:h-3/5 lg:w-2/5 lg:h-full xl:w-2/6 mx-auto xl:h-[55%] xl:my-6 min-[320px]:w-[90%]">
      <div className="relative flex flex-col gap-y-1 h-[83%] md:h-[82%]">
        <div className="border border-zinc-600 h-1/2 rounded-2xl py-3 px-4 flex justify-between items-center">
          <div className="left flex flex-col justify-between h-full">
            <h3 className="font-semibold text-lg text-[#ffffffa6]">
              {t("sell")}
            </h3>
            <input
              type="text"
              value={sellAmount}
              onChange={(e) => {
                const val = e.target.value;
                if (/^\d*\.?\d*$/.test(val)) {
                  setSellAmount(val);
                }
              }}
              className="outline-none border-none w-full font-semibold md:text-3xl text-2xl bg-transparent"
              placeholder="0"
            />
            <div className="text-[#ffffffa6] mt-1 md:text-base text-sm">≈ ${sellAmount || 0}</div>
          </div>

          <div className=" right min-[320px]:w-fit ">
            <button
              type="button"
              onClick={() => handleSelectToken("sell")}
              aria-haspopup="menu"
              aria-expanded={openSelector === "sell"}
              aria-label={t("selectSellToken") || "Select sell token"}
              className="border border-[#ffffffa6] w-full flex rounded-full justify-center items-center gap-1 px-4 py-1 min-[320px]:pl-2 min-[320px]:pr-1 xl:gap-1"
            >
              <img
                src={sellToken?.icon || ETH}
                alt={sellToken?.symbol || "ETH"}
                className="w-6 h-6"
              />
              <span className="font-semibold text-lg min-[320px]:text-xs sm:text-base xl:text-lg">
                {sellToken?.symbol || "ETH"}
              </span>
              <IoIosArrowDown className="w-10" aria-hidden="true" />
            </button>
            {openSelector === "sell" && (
              <SelectTokens
                onSelect={(token) => {
                  if (token) setSellToken(token);
                  setOpenSelector(null);
                }}
              />
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleSwap}
          aria-label={t("swapTokens") || "Swap tokens"}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-800 border-4 border-[#1F1F1F] text-2xl rounded-xl p-2"
        >
          <FiArrowDown aria-hidden="true" />
        </button>

        <div className="bg-[#161615] h-1/2 rounded-2xl py-3 px-4 flex justify-between items-center ">
          <div className="left flex flex-col justify-between h-full">
            <h3 className="font-semibold text-lg text-[#ffffffa6]">
              {t("buy")}
            </h3>
            <input
              type="text"
              value={buyAmount}
              aria-label={t("buyAmount") || "Buy amount"}
              inputMode="decimal"
              readOnly
              aria-disabled="true"
              className="outline-none border-none w-full font-semibold md:text-3xl text-2xl bg-transparent"
              placeholder="0"
              disabled
            />
            <div className="text-[#ffffffa6] mt-1 md:text-base text-sm">≈ ${buyAmount || 0}</div>
          </div>

          <div className="right">
            <button
              type="button"
              onClick={() => handleSelectToken("buy")}
              aria-haspopup="menu"
              aria-expanded={openSelector === "buy"}
              aria-label={t("selectBuyToken") || "Select buy token"}
              className="bg-[#508dc7] py-1 px-4 rounded-full flex items-center gap-2 text-lg font-bold min-[320px]:text-sm min-[320px]:px-3 min-[320px]:gap-1 sm:text-base xl:text-lg xl:px-4"
            >
              {buyToken?.symbol || "USDT"}
              <IoIosArrowDown className="" aria-hidden="true" />
            </button>
            {openSelector === "buy" && (
              <SelectTokens
                onSelect={(token) => {
                  if (token) setBuyToken(token);
                  setOpenSelector(null);
                }}
              />
            )}
          </div>
        </div>
      </div>

      <button
        onClick={handleGetStarted}
        className="bg-[#293038] py-3 rounded-2xl font-bold text-lg w-full mt-1 cursor-pointer"
      >
        {t("getstarted")}
      </button>
    </div>
  );
}

export default SwapCard;
