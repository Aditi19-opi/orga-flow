import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useStore } from "../context/StoreContext";

const Layout = ({ children }) => {
  const { pathname, search } = useLocation();
  const { toastMessage } = useStore();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, search]);

  return (
    <div className="min-h-screen flex flex-col bg-[#fef9f5] text-[#1e241b]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* Subtle Floating Toast Feedback */}
      <div
        aria-live="polite"
        className={`fixed bottom-5 right-5 z-50 transition-all duration-300 ${
          toastMessage
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        {toastMessage && (
          <div className="flex items-center gap-2.5 rounded-full bg-[#1e241b] text-[#fef9f5] px-4 py-2.5 text-[13px] font-medium shadow-[0_14px_34px_rgba(30,36,27,0.22)] border border-white/10">
            <CheckCircle2 className="w-4 h-4 text-[#d6dbc0] shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Layout;
