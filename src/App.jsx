import React, { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LiquidityPage from "./pages/LiquidityPage";
import AppLayout from "./pages/AppLayout";
import Home from "./pages/Home";
import Setting from "./pages/Setting";
import ConnectWallet from "./pages/ConnectWallet";
import PoolAnalytics from "./pages/PoolAnalytics";
import TermsOfUse from "./pages/TermsOfUse";
import NotFound from "./pages/NotFound";
import Notifications from "./pages/Notifications";
import Buy from "./pages/Buy";
import Sell from "./pages/Sell";

function App() {
  const [showSearchToken, setShowSearchToken] = useState(false);
  const handleSearchToken = () => setShowSearchToken((prev) => !prev);

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <AppLayout
          handleSearchToken={handleSearchToken}
          setShowSearchToken={setShowSearchToken}
          showSearchToken={showSearchToken}
        />
      ),
      children: [
        { path: "/", element: <Home /> },
        { path: "/liquidity", element: <LiquidityPage /> },
        { path: "/setting", element: <Setting /> },
        { path: "/connect-wallet", element: <ConnectWallet /> },
        { path: "/pool-analytics", element: <PoolAnalytics /> },
        { path: "/notifications", element: <Notifications /> },
        { path: "/terms-of-use", element: <TermsOfUse /> },
        { path: "/buy", element: <Buy /> },
        { path: "/sell", element: <Sell /> },
      ],
    },
    { path: "*", element: <NotFound /> },
  ]);

  return (
    <div>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
