import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { CATEGORIES, PRODUCTS } from "../data/storeData";

const Occasions = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const activeCategory =
    CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];

  const matchingBouquets = PRODUCTS.filter(
    (p) => p.occasion === activeCategory.slug
  );
  const displayedBouquets =
    matchingBouquets.length > 0 ? matchingBouquets : PRODUCTS.slice(0, 4);

  return (
    <Layout>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14">
        <Reveal>
          <p className="font-editorial italic text-[16px] text-[#4a5a36]">
            Floral Gifting Guide
          </p>
          <h1 className="mt-1 text-[32px] sm:text-[42px] font-normal text-[#1e241b] leading-tight">
            Bouquets by Occasion
          </h1>
          <p className="mt-2 text-[14px] sm:text-[15px] text-[#5b6357] max-w-2xl">
            Select a celebration to discover curated color palettes, seasonal
            stem varieties, and florist gifting advice.
          </p>
        </Reveal>

        {/* Interactive Occasion Selector Tabs */}
        <div className="mt-7 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = cat.slug === activeCategory.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate(`/occasions/${cat.slug}`)}
                className={`px-5 py-2.5 rounded-full text-[13px] font-medium transition-all duration-200 ${
                  active
                    ? "bg-[#4a5a36] text-white shadow-sm"
                    : "bg-white border border-[#e6dfd3] text-[#1e241b] hover:border-[#4a5a36]"
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Occasion Spotlight Banner */}
        <div className="mt-8 rounded-3xl overflow-hidden bg-white border border-[#e6dfd3] shadow-[0_16px_44px_rgba(30,36,27,0.05)] grid grid-cols-1 lg:grid-cols-[1fr_1.15fr]">
          <div className="aspect-[16/11] lg:aspect-auto bg-[#f5efe6] overflow-hidden">
            <img
              src={activeCategory.image}
              alt={activeCategory.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f7d6d4]/70 text-[#384628] text-[11px] font-medium uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{activeCategory.mood}</span>
                </span>

                {activeCategory.palette && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-[#5b6357]">Palette:</span>
                    {activeCategory.palette.map((hex) => (
                      <span
                        key={hex}
                        style={{ backgroundColor: hex }}
                        className="w-4 h-4 rounded-full border border-black/10"
                      />
                    ))}
                  </div>
                )}
              </div>

              <h2 className="mt-4 text-[28px] sm:text-[34px] font-normal text-[#1e241b]">
                {activeCategory.title} Arrangements
              </h2>
              <p className="mt-2 text-[15px] text-[#5b6357] leading-relaxed">
                {activeCategory.desc}. {activeCategory.etiquette}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#e6dfd3]">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#4a5a36]">
                    Featured Stems
                  </p>
                  <p className="mt-1 text-[13px] text-[#1e241b] leading-relaxed">
                    {activeCategory.recommendedStems}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#4a5a36]">
                    Florist Note
                  </p>
                  <p className="mt-1 text-[13px] text-[#5b6357] leading-relaxed">
                    {activeCategory.giftingTip}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/gifts"
                className="inline-flex items-center gap-2 bg-[#4a5a36] hover:bg-[#384628] text-white text-[13px] font-medium px-6 py-3 rounded-full transition-colors"
              >
                <span>Pair with wrapping &amp; note</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={`/collections?occasion=${activeCategory.slug}`}
                className="inline-flex items-center gap-2 border border-[#e6dfd3] hover:border-[#4a5a36] text-[#1e241b] text-[13px] font-medium px-6 py-3 rounded-full transition-colors"
              >
                Filter in catalog
              </Link>
            </div>
          </div>
        </div>

        {/* Recommended Bouquets for this Occasion */}
        <div className="mt-12">
          <h2 className="text-[24px] sm:text-[28px] font-normal text-[#1e241b] mb-6">
            Recommended for {activeCategory.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedBouquets.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Occasions;
