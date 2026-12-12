import React from "react";
import { Flower2, ShieldCheck, Truck } from "lucide-react";
import Reveal from "./Reveal";
import Reward from "./Reward";

const TRUST_FEATURES = [
  {
    id: "fresh",
    icon: Flower2,
    title: "Fresh blooms",
    desc: "Handpicked daily from trusted local growers for lasting vibrancy.",
  },
  {
    id: "delivery",
    icon: Truck,
    title: "Same-day delivery",
    desc: "Fast, temperature-safe courier delivery when you need it most.",
  },
  {
    id: "guarantee",
    icon: ShieldCheck,
    title: "Satisfaction guaranteed",
    desc: "Artisanal quality blooms backed by our freshness promise.",
  },
];

const Features = () => {
  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-6 md:gap-8 items-stretch">
        {/* Storefront Guarantees */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {TRUST_FEATURES.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <Reveal key={item.id} delay={idx * 75} className="h-full">
                <div className="h-full rounded-3xl bg-white border border-[#e6dfd3] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_6px_20px_rgba(30,36,27,0.03)] hover:border-[#c99d56] hover:-translate-y-1 transition-all duration-300">
                  <div className="w-11 h-11 rounded-2xl bg-[#f5efe6] text-[#4a5a36] flex items-center justify-center">
                    <IconComponent className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-medium text-[#1e241b]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#5b6357] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bloom Points Rewards Banner */}
        <Reveal delay={200} className="h-full flex">
          <div className="w-full flex flex-col justify-center">
            <Reward />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Features;
