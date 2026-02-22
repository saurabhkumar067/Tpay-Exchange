import React, { useEffect } from "react";
import Navbar from "../components/Navbar/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import SearchToken from "../components/searchToken";
import { useLocation } from "react-router-dom";

function AppLayout({ handleSearchToken, setShowSearchToken, showSearchToken }) {
  const location = useLocation();

  useEffect(() => {
    const main = document.getElementById("main-content");
    if (main) main.focus();
  }, [location.pathname]);
  return (
    <>
      <Navbar
        handleSearchToken={handleSearchToken}
        setShowSearchToken={setShowSearchToken}
      />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>

      {showSearchToken && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[2000] flex justify-center items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Search Token Modal"
        >
          <SearchToken setShowSearchToken={setShowSearchToken} />
        </div>
      )}
      <Footer />
    </>
  );
}

export default AppLayout;
