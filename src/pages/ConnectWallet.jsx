import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import EthereumProvider from "@walletconnect/ethereum-provider";
import { loadConnectKit } from "@ledgerhq/connect-kit-loader";
import CoinbaseWalletSDK from "@coinbase/wallet-sdk";
import TrezorConnect from "@trezor/connect-web";

const INFURA_URL =
  "https://mainnet.infura.io/v3/5a3e56515fb945dc8f334b3381665270";
const PUBLIC_RPC = "https://cloudflare-eth.com";
const CHAIN_ID = 1;

function ConnectWallet() {
  const { t } = useTranslation();
  const [connectedWallet, setConnectedWallet] = useState(null);
  const [connectedAddress, setConnectedAddress] = useState(null);

  const [walletConnectProvider, setWalletConnectProvider] = useState(null);
  const [coinbaseProvider, setCoinbaseProvider] = useState(null);

  useEffect(() => {
    TrezorConnect.init({
      connectSrc: "https://connect.trezor.io/9/",
      lazyLoad: true,
      manifest: {
        email: "you@example.com",
        appUrl: "http://localhost:5173",
      },
    });
  }, []);

  useEffect(() => {
    return () => {
      if (walletConnectProvider && walletConnectProvider.disconnect) {
        try {
          walletConnectProvider.disconnect();
        } catch {
          /* ignore */
        }
      }
      if (coinbaseProvider && coinbaseProvider.close) {
        try {
          coinbaseProvider.close();
        } catch {
          /* ignore */
        }
      }
    };
  }, [walletConnectProvider, coinbaseProvider]);

  const wallets = [
    {
      id: "metamask",
      image: "/assets/wallet icon/MetaMask.png",
      title: "MetaMask",
      disc: t("wallet.metamaskDesc"),
    },
    {
      id: "walletconnect",
      image: "/assets/wallet icon/WalletConnect.png",
      title: "WalletConnect",
      disc: t("wallet.walletconnectDesc"),
    },
    {
      id: "ledger",
      image: "/assets/wallet icon/Ledger.png",
      title: "Ledger",
      disc: t("wallet.ledgerDesc"),
    },
    {
      id: "trust",
      image: "/assets/wallet icon/trustWallet.png",
      title: "Trust Wallet",
      disc: t("wallet.trustDesc"),
    },
    {
      id: "coinbase",
      image: "/assets/wallet icon/Coinbase Wallet.png",
      title: "Coinbase Wallet",
      disc: t("wallet.coinbaseDesc"),
    },
    {
      id: "trezor",
      image: "/assets/wallet icon/Trezor.png",
      title: "Trezor",
      disc: t("wallet.trezorDesc"),
    },
  ];

  async function connectWallet(id) {
    try {
      let accounts = [];

      if (id === "metamask" || id === "trust") {
        if (!window.ethereum) {
          alert("Wallet not installed!");
          return;
        }
        accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
      }

      if (id === "walletconnect") {
        const provider = await EthereumProvider.init({
          projectId: "0749e5ce9a6057718364a63bb8271bbc",
          chains: [CHAIN_ID],
          showQrModal: true,
        });

        await provider.connect();
        setWalletConnectProvider(provider);
        accounts =
          provider.accounts ||
          (await provider.request({ method: "eth_accounts" })) ||
          [];
      }

      if (id === "ledger") {
        const connectKit = await loadConnectKit();
        const transport = await connectKit().createWebUSBTransport();
        const Eth = (await import("@ledgerhq/hw-app-eth")).default;
        const eth = new Eth(transport);
        const { address } = await eth.getAddress("44'/60'/0'/0/0");
        accounts = [address];
      }

      if (id === "coinbase") {
        console.log("[coinbase] init CoinbaseWalletSDK");
        const coinbase = new CoinbaseWalletSDK({
          appName: "My App",
          appLogoUrl: "https://yourapp.com/logo.png",
          darkMode: false,
        });

        let provider = null;
        let lastError = null;

        try {
          console.log(
            "[coinbase] trying makeWeb3Provider({rpc,chainId}) with INFURA_URL"
          );
          provider = coinbase.makeWeb3Provider({
            rpc: { [CHAIN_ID]: INFURA_URL },
            chainId: CHAIN_ID,
          });
        } catch (err) {
          console.warn(
            "[coinbase] object signature failed:",
            err?.message || err
          );
          lastError = err;
        }

        if (!provider) {
          try {
            console.log(
              "[coinbase] trying makeWeb3Provider(url, chainId) with INFURA_URL"
            );
            provider = coinbase.makeWeb3Provider(INFURA_URL, CHAIN_ID);
          } catch (err) {
            console.warn(
              "[coinbase] (url,chainId) signature failed:",
              err?.message || err
            );
            lastError = err;
          }
        }

        if (!provider) {
          try {
            console.log("[coinbase] falling back to public RPC:", PUBLIC_RPC);
            provider = coinbase.makeWeb3Provider(PUBLIC_RPC, CHAIN_ID);
          } catch (err) {
            console.error("[coinbase] fallback failed:", err?.message || err);
            lastError = err;
          }
        }

        if (!provider) {
          throw new Error(
            "Coinbase provider init failed. Last error: " +
              (lastError?.message || lastError)
          );
        }

        setCoinbaseProvider(provider);
        console.log("[coinbase] provider created:", provider);

        try {
          const chain = await provider.request({ method: "eth_chainId" });
          console.log("[coinbase] eth_chainId:", chain);
        } catch (err) {
          console.warn(
            "[coinbase] eth_chainId request failed:",
            err?.message || err
          );
        }

        try {
          accounts = await provider.request({ method: "eth_requestAccounts" });
        } catch (errRequest) {
          if (provider.enable) {
            try {
              accounts = await provider.enable();
            } catch (eEnable) {
              console.error("[coinbase] provider.enable() failed:", eEnable);
              throw eEnable;
            }
          } else {
            console.error("[coinbase] eth_requestAccounts failed:", errRequest);
            throw errRequest;
          }
        }
      }

      if (id === "trezor") {
        const response = await TrezorConnect.ethereumGetAddress({
          path: "m/44'/60'/0'/0/0",
          showOnTrezor: true,
        });
        if (response.success) accounts = [response.payload.address];
        else throw new Error(response.payload.error);
      }

      if (accounts && accounts.length > 0) {
        setConnectedWallet(id);
        setConnectedAddress(accounts[0]);
        console.log(`[${id}] connected:`, accounts[0]);
      } else {
        throw new Error("No accounts returned from provider");
      }
    } catch (err) {
      console.error(`${id} connection error:`, err);
      alert(`${id} connection failed: ${err?.message || err}`);
    }
  }

  async function disconnectWallet() {
    try {
      if (connectedWallet === "walletconnect" && walletConnectProvider) {
        await walletConnectProvider.disconnect();
        setWalletConnectProvider(null);
      }

      if (connectedWallet === "coinbase" && coinbaseProvider) {
        if (coinbaseProvider.close) {
          await coinbaseProvider.close();
        } else if (coinbaseProvider.disconnect) {
          await coinbaseProvider.disconnect();
        }
        setCoinbaseProvider(null);
      }

      if (connectedWallet === "trezor") {
        await TrezorConnect.dispose();
      }
    } catch (err) {
      console.error("Disconnect error:", err);
    }

    setConnectedWallet(null);
    setConnectedAddress(null);
  }

  return (
    <div className="px-52 py-10 min-[320px]:px-6 min-[320px]:py-4 lg:px-32 lg:py-10 xl:px-52">
      <h1 className="text-3xl font-bold min-[320px]:text-lg sm:text-3xl">
        {t("wallet.title")}
      </h1>

      {/* Live region for assistive tech to announce connection changes */}
      <div aria-live="polite" className="sr-only">
        {connectedWallet
          ? `${connectedWallet} connected ${connectedAddress || ""}`
          : "No wallet connected"}
      </div>

      <ul className="mt-6 space-y-6" role="list">
        {wallets.map((wallet) => (
          <li
            key={wallet.id}
            className="flex items-center justify-between mt-8 min-[320px]:mt-6 min-[320px]:flex min-[425px]:mt-8"
          >
            <div className="flex items-center gap-4">
              <div className="logo w-[8%] rounded-lg  min-[320px]:w-[20%] sm:w-[14%] md:w-[10%] xl:w-[8%]">
                <img
                  src={wallet.image}
                  alt={wallet.title}
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div>
                <h3 className="text-lg min-[320px]:font-semibold sm:font-normal">
                  {wallet.title}
                </h3>
                <p className="text-[#9CABBA] text-base min-[320px]:text-xs sm:text-base">
                  {wallet.disc}
                </p>
              </div>
            </div>

            {connectedWallet === wallet.id ? (
              <button
                type="button"
                onClick={disconnectWallet}
                aria-label={`Disconnect ${wallet.title}`}
                className="bg-red-600 py-2 px-5 rounded-md cursor-pointer hover:bg-red-700 duration-200"
              >
                {t("wallet.disconnect", {
                  address: connectedAddress ? `${connectedAddress?.slice(0, 6)}...${connectedAddress?.slice(-4)}` : "",
                }) || `Disconnect (${connectedAddress?.slice(0, 6)}...${connectedAddress?.slice(-4)})`}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => connectWallet(wallet.id)}
                aria-label={`Connect ${wallet.title}`}
                className="bg-[#293038] py-2 px-5 rounded-md cursor-pointer hover:bg-[#4c5259] duration-200 min-[320px]:px-3 min-[320px]:text-xs min-[320px]:mt-2 min-[425px]:mt-0 min-[425px]:px-5 min-[425px]:text-base "
              >
                {t("wallet.connect")}
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ConnectWallet;
