import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import giftbox from "../assets/gift-box.png";

const Reward = () => {
  return (
    <div
      id="rewards"
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#e2e6cf] via-[#d6dbc0] to-[#c7cfa6] border border-[#c3cba4] p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-[0_14px_34px_rgba(74,90,54,0.10)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/30 blur-2xl"
      />

      <div className="relative flex items-center gap-4 sm:gap-5 flex-1">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/65 backdrop-blur-xs border border-white/80 p-2 flex items-center justify-center shrink-0 shadow-xs">
          <img
            src={giftbox}
            alt="Bloom Points Rewards gift box"
            loading="lazy"
            className="w-full h-full object-contain"
          />
        </div>

        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#384628] mb-1">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Loyalty Program</span>
          </div>
          <h3 className="text-[20px] sm:text-[22px] font-normal text-[#1e241b] leading-snug">
            Bloom Points Rewards
          </h3>
          <p className="mt-1 text-[13px] text-[#384628]/90 leading-relaxed max-w-sm">
            Earn points on every order and unlock exclusive member prices.
          </p>
        </div>
      </div>

      <Link
        to="/rewards"
        className="group relative shrink-0 w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#fef9f5] text-[#1e241b] text-[13px] font-medium px-6 py-3 rounded-full shadow-sm hover:shadow-md active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36]"
      >
        <span>Join now</span>
        <ArrowRight className="w-4 h-4 text-[#4a5a36] transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </div>
  );
};

export default Reward;
