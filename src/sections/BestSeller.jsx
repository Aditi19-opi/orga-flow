import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { FINISHING_TOUCHES, PRODUCTS } from "../data/storeData";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import PersonalizedCard from "../components/PersonalizedCard";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";

const TAB_FILTERS = [
  { key: "featured", label: "All Favorites" },
  { key: "SIGNATURE", label: "Signature" },
  { key: "PREMIUM", label: "Premium" },
  { key: "SEASONAL", label: "Seasonal" },
  { key: "BRIDAL", label: "Bridal" },
];

const BestSeller = () => {
  const [activeTab, setActiveTab] = useState("featured");
  const { selectedTouchId, setSelectedTouchId, selectedTouch } = useStore();

  const displayedProducts = useMemo(() => {
    const favorites = PRODUCTS.filter((p) => p.bestSeller);
    if (activeTab === "featured") return favorites;
    return PRODUCTS.filter((p) =>
      p.collection.toUpperCase().includes(activeTab)
    ).slice(0, 6);
  }, [activeTab]);

  return (
    <section
      id="best-sellers"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 md:py-12 space-y-10"
    >
      {/* BEST SELLERS SHOWCASE */}
      <div>
        <Reveal>
          <SectionHeader
            eyebrow="Most Loved Arrangements"
            title="Best Sellers &amp; Atelier Picks"
            subtitle="Hand-crafted seasonal favorites chosen daily by our Moscow florists."
            className="mb-5"
            action={
              <Link
                to="/collections"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#e6dfd3] hover:border-[#4a5a36] text-[12px] font-medium text-[#1e241b] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36]"
              >
                <span>View all {PRODUCTS.length} items</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#4a5a36] transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            }
          />
        </Reveal>

        {/* Collection Quick Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {TAB_FILTERS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-1.5 rounded-full text-[12px] font-medium transition-all duration-200 ${
                  active
                    ? "bg-[#4a5a36] text-white shadow-xs"
                    : "bg-white border border-[#e6dfd3] text-[#1e241b] hover:border-[#4a5a36]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProducts.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 60} className="h-full">
              <ProductCard product={item} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* FULL-WIDTH MAKE IT PERSONAL STUDIO STRIP */}
      <Reveal delay={100}>
        <aside
          id="personalize"
          className="rounded-3xl bg-white border border-[#e6dfd3] p-5 sm:p-7 shadow-[0_12px_36px_rgba(30,36,27,0.04)]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#e6dfd3]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#50603b] mb-1">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Finishing Touches</span>
              </div>
              <h2 className="text-[24px] sm:text-[26px] font-normal text-[#1e241b] leading-tight">
                Make it personal
              </h2>
              <p className="mt-1 text-[13px] sm:text-[14px] font-light text-[#5b6357]">
                Select a signature wrap, ribbon, or keepsake to include with
                your bouquet.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {selectedTouch && (
                <div className="inline-flex items-center gap-2 rounded-full bg-[#f5efe6] px-3.5 py-1.5 text-[12px]">
                  <span className="text-[#5b6357]">Active:</span>
                  <span className="font-medium text-[#4a5a36]">
                    {selectedTouch.title} ({selectedTouch.priceLabel})
                  </span>
                </div>
              )}
              <Link
                to="/gifts"
                className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-[#4a5a36] hover:text-[#384628] transition-colors"
              >
                <span>Open Gifts Studio</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {FINISHING_TOUCHES.map((item) => (
              <PersonalizedCard
                key={item.id}
                image={item.image}
                title={item.title}
                priceLabel={item.priceLabel}
                selected={selectedTouchId === item.id}
                onSelect={() => setSelectedTouchId(item.id)}
              />
            ))}
          </div>
        </aside>
      </Reveal>
    </section>
  );
};

export default BestSeller;
