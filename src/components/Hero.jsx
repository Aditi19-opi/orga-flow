import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Flower2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import bigflowerImage from "../assets/bigflowerImage.jpg";
import { DELIVERY_ZONES } from "../data/storeData";
import { useStore } from "../context/StoreContext";
import Reveal from "./Reveal";

const Hero = () => {
  const [locationOpen, setLocationOpen] = useState(false);
  const { deliveryCity, setDeliveryCity } = useStore();

  return (
    <section className="relative w-full overflow-hidden">
      {/* Subtle organic radial glow in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#d6dbc0]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-[#f7d6d4]/25 blur-3xl"
      />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-12 md:py-14">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-14">
          {/* LEFT CONTENT */}
          <div className="w-full lg:w-[52%] flex flex-col items-start">
            <Reveal delay={40}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5efe6] border border-[#e6dfd3] text-[12px] font-medium text-[#435334] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#50603b] animate-subtle-pulse" />
                <span className="tracking-wide uppercase text-[11px]">
                  OrgaFlow Botanical Studio
                </span>
              </div>
            </Reveal>

            <Reveal delay={110}>
              <h1 className="text-[2.4rem] sm:text-[3.25rem] xl:text-[4.25rem] leading-[1.03] font-normal text-[#2e3a23]">
                Thoughtful flowers for{" "}
                <span className="italic font-light text-[#50603b]">
                  every moment
                </span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-5 text-[15px] sm:text-[17px] text-[#5b6357] leading-relaxed max-w-xl">
                Premium hand-tied bouquets, curated keepsake gifts, and
                thoughtful finishing touches crafted to say what words
                can&apos;t.
              </p>
            </Reveal>

            {/* PRIMARY & SECONDARY CTAs */}
            <Reveal delay={240} className="w-full sm:w-auto">
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/collections"
                  className="group inline-flex justify-center items-center gap-3 bg-[#4a5a36] hover:bg-[#384628] text-white text-[14px] font-medium py-3.5 px-7 rounded-full shadow-[0_10px_25px_rgba(74,90,54,0.22)] hover:shadow-[0_14px_30px_rgba(56,70,40,0.28)] active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4a5a36]"
                >
                  <span>Shop bouquets</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/occasions"
                  className="inline-flex justify-center items-center gap-2 border border-[#4a5a36]/40 hover:border-[#4a5a36] bg-white/70 hover:bg-white text-[#384628] text-[14px] font-medium py-3.5 px-7 rounded-full transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4a5a36]"
                >
                  Explore occasions
                </Link>
              </div>
            </Reveal>

            {/* INTERACTIVE DELIVERY LOCATION SELECTOR */}
            <Reveal delay={300}>
              <div className="relative mt-6">
                <button
                  type="button"
                  onClick={() => setLocationOpen((prev) => !prev)}
                  aria-expanded={locationOpen}
                  className="inline-flex items-center gap-2.5 bg-white border border-[#e6dfd3] hover:border-[#c99d56] rounded-full py-2.5 px-4 shadow-xs transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#50603b]"
                >
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#f5efe6] text-[#4a5a36]">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[13px] text-[#1e241b] font-medium whitespace-nowrap">
                    Delivering to {deliveryCity}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5b6357] transition-transform duration-200 ${
                      locationOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {locationOpen && (
                  <div className="mt-2 w-64 rounded-2xl bg-white border border-[#e6dfd3] p-2 shadow-[0_14px_32px_rgba(30,36,27,0.10)]">
                    <p className="px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[#5b6357]">
                      Select Delivery City
                    </p>
                    {DELIVERY_ZONES.map((city) => {
                      const active = city === deliveryCity;
                      return (
                        <button
                          key={city}
                          type="button"
                          onClick={() => {
                            setDeliveryCity(city);
                            setLocationOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] transition-colors ${
                            active
                              ? "bg-[#f5efe6] text-[#4a5a36] font-medium"
                              : "text-[#1e241b] hover:bg-[#fef9f5]"
                          }`}
                        >
                          <span>{city}</span>
                          {active && <Check className="w-3.5 h-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </Reveal>

            {/* STUDIO HIGHLIGHTS STRIP */}
            <Reveal delay={360} className="w-full">
              <div className="mt-9 pt-6 border-t border-[#e6dfd3] grid grid-cols-3 gap-3 sm:gap-6 max-w-lg">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#f5efe6] flex items-center justify-center text-[#4a5a36] shrink-0">
                    <Flower2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[#1e241b] leading-tight">
                      Fresh Blooms
                    </p>
                    <p className="text-[11px] text-[#5b6357] truncate">
                      Picked daily
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#f5efe6] flex items-center justify-center text-[#4a5a36] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[#1e241b] leading-tight">
                      Same-Day
                    </p>
                    <p className="text-[11px] text-[#5b6357] truncate">
                      Express courier
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#f5efe6] flex items-center justify-center text-[#4a5a36] shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[#1e241b] leading-tight">
                      Guaranteed
                    </p>
                    <p className="text-[11px] text-[#5b6357] truncate">
                      Quality promise
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT IMAGE SHOWCASE */}
          <div className="w-full lg:w-[48%]">
            <Reveal variant="scale" delay={120}>
              <div className="relative group">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -inset-3 rounded-[2rem] border border-[#d6dbc0] bg-[#f5efe6]/60 -z-10 translate-x-2 translate-y-2 transition-transform duration-500 group-hover:translate-x-3 group-hover:translate-y-3"
                />

                <div className="relative overflow-hidden rounded-[1.75rem] bg-[#f5efe6] shadow-[0_24px_60px_rgba(30,36,27,0.12)]">
                  <img
                    src={bigflowerImage}
                    alt="Hand-tied artisanal floral bouquet arrangement"
                    className="w-full h-[320px] sm:h-[420px] lg:h-[540px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1e241b]/45 via-[#1e241b]/10 to-transparent"
                  />

                  <Link
                    to="/bouquets/2"
                    className="animate-float-slow absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-white/92 backdrop-blur-md border border-white/70 rounded-2xl p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.12)] hover:bg-white transition-colors"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-editorial italic text-[13px] text-[#50603b]">
                          Seasonal Highlight
                        </p>
                        <p className="text-[14px] font-medium text-[#1e241b]">
                          Signature Hand-Tied Stems
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#f7d6d4] text-[#384628] text-[11px] font-medium shrink-0">
                        Explore
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
