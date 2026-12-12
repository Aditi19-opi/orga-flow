import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Award, CheckCircle2, Gift, Sparkles } from "lucide-react";
import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import giftbox from "../assets/gift-box.png";
import { REWARD_TIERS, REWARD_WAYS } from "../data/storeData";

const Rewards = () => {
  const [joined, setJoined] = useState(false);

  return (
    <Layout>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14 space-y-12">
        {/* Hero Loyalty Banner */}
        <Reveal>
          <div className="rounded-3xl bg-gradient-to-br from-[#e2e6cf] via-[#d6dbc0] to-[#c7cfa6] border border-[#c3cba4] p-7 sm:p-12 grid grid-cols-1 md:grid-cols-[1.4fr_0.8fr] items-center gap-8 shadow-[0_18px_44px_rgba(74,90,54,0.12)]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#384628] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>OrgaFlow Membership</span>
              </div>
              <h1 className="text-[32px] sm:text-[44px] font-normal text-[#1e241b] leading-tight">
                Bloom Points Rewards
              </h1>
              <p className="mt-3 text-[15px] sm:text-[16px] text-[#384628] max-w-xl leading-relaxed">
                Earn points on every bouquet, gift wrap, and seasonal order to
                unlock exclusive member prices and priority courier slots.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setJoined(true)}
                  className="inline-flex items-center gap-2 bg-[#4a5a36] hover:bg-[#384628] text-white text-[14px] font-medium px-7 py-3 rounded-full shadow-sm transition-colors"
                >
                  {joined ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Membership Activated</span>
                    </>
                  ) : (
                    <span>Join Bloom Points Free</span>
                  )}
                </button>
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-2 bg-white/85 hover:bg-white text-[#1e241b] text-[14px] font-medium px-6 py-3 rounded-full transition-colors"
                >
                  Shop &amp; earn points
                </Link>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-3xl bg-white/60 border border-white/80 p-5 flex items-center justify-center shadow-sm">
                <img
                  src={giftbox}
                  alt="Bloom Points Rewards gift box"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Ways to Earn */}
        <div>
          <div className="mb-6">
            <p className="font-editorial italic text-[16px] text-[#4a5a36]">
              How It Works
            </p>
            <h2 className="text-[28px] sm:text-[32px] font-normal text-[#1e241b]">
              Simple ways to collect Bloom Points
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REWARD_WAYS.map((way) => (
              <div
                key={way.title}
                className="rounded-3xl bg-[#f5efe6] border border-[#e6dfd3] p-6 space-y-2"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-white text-[#4a5a36] text-[11px] font-semibold">
                  {way.points}
                </span>
                <h3 className="text-[19px] font-medium text-[#1e241b] pt-1">
                  {way.title}
                </h3>
                <p className="text-[13px] text-[#5b6357] leading-relaxed">
                  {way.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Membership Tiers */}
        <div>
          <div className="mb-6">
            <p className="font-editorial italic text-[16px] text-[#4a5a36]">
              Tier Benefits
            </p>
            <h2 className="text-[28px] sm:text-[32px] font-normal text-[#1e241b]">
              Grow with every bouquet
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REWARD_TIERS.map((item, idx) => (
              <Reveal key={item.tier} delay={idx * 75}>
                <div className="h-full rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-[0_8px_24px_rgba(30,36,27,0.03)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-[#f5efe6] text-[#4a5a36] text-[11px] font-medium uppercase tracking-wider">
                        {item.range}
                      </span>
                      <Award className="w-5 h-5 text-[#c99d56]" />
                    </div>
                    <h3 className="mt-4 text-[24px] font-normal text-[#1e241b]">
                      {item.tier}
                    </h3>
                    <p className="mt-2 text-[14px] text-[#5b6357] leading-relaxed">
                      {item.perk}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#e6dfd3] flex items-center gap-2 text-[12px] font-medium text-[#384628]">
                    <Gift className="w-4 h-4 text-[#4a5a36] shrink-0" />
                    <span>{item.highlight}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Rewards;
