import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { CATEGORIES, PRODUCTS } from "../data/storeData";

const FILTERS = [
  { key: "all", label: "All Collections" },
  { key: "signature", label: "Signature" },
  { key: "premium", label: "Premium" },
  { key: "seasonal", label: "Seasonal" },
  { key: "bridal", label: "Bridal & Bespoke" },
  { key: "gifts", label: "Gifts & Sets" },
];

const Collections = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = searchParams.get("collection") || "all";
  const initialOccasion = searchParams.get("occasion") || "all";
  const queryParam = searchParams.get("q") || "";

  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const [activeOccasion, setActiveOccasion] = useState(initialOccasion);
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (activeFilter !== "all") {
      list = list.filter((item) =>
        item.collection.toLowerCase().includes(activeFilter.toLowerCase())
      );
    }

    if (activeOccasion !== "all") {
      list = list.filter((item) => item.occasion === activeOccasion);
    }

    if (queryParam.trim()) {
      const q = queryParam.toLowerCase();
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.collection.toLowerCase().includes(q) ||
          item.occasion.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.priceValue - b.priceValue);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.priceValue - a.priceValue);
    }

    return list;
  }, [activeFilter, activeOccasion, queryParam, sortBy]);

  const handleFilterClick = (key) => {
    setActiveFilter(key);
    const next = new URLSearchParams(searchParams);
    if (key === "all") next.delete("collection");
    else next.set("collection", key);
    setSearchParams(next);
  };

  const handleOccasionChange = (slug) => {
    setActiveOccasion(slug);
    const next = new URLSearchParams(searchParams);
    if (slug === "all") next.delete("occasion");
    else next.set("occasion", slug);
    setSearchParams(next);
  };

  const clearSearch = () => {
    const next = new URLSearchParams(searchParams);
    next.delete("q");
    setSearchParams(next);
  };

  return (
    <Layout>
      {/* Editorial Collection Banner */}
      <section className="bg-[#f5efe6] border-b border-[#e6dfd3]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14">
          <Reveal>
            <p className="font-editorial italic text-[16px] text-[#4a5a36]">
              Seasonal Floral Archive
            </p>
            <div className="mt-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-[32px] sm:text-[42px] font-normal text-[#1e241b] leading-tight">
                  Curated Collections
                </h1>
                <p className="mt-2 text-[14px] sm:text-[15px] text-[#5b6357] max-w-2xl">
                  Explore {PRODUCTS.length} hand-tied signature bouquets, lush
                  peony and dahlia arrangements, architectural bridal florals,
                  and keepsake sets.
                </p>
              </div>
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-[#e6dfd3] text-[12px] font-medium text-[#384628] w-fit tabular-nums">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "item" : "items"} shown
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filter Toolbar & Catalog Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#e6dfd3]">
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => {
              const active = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => handleFilterClick(f.key)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${
                    active
                      ? "bg-[#4a5a36] text-white shadow-xs"
                      : "bg-white border border-[#e6dfd3] text-[#1e241b] hover:border-[#4a5a36]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {queryParam && (
              <button
                type="button"
                onClick={clearSearch}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f7d6d4]/70 text-[#1e241b] text-[12px] font-medium hover:bg-[#f7d6d4] transition-colors"
              >
                <span>Search: &ldquo;{queryParam}&rdquo;</span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            <select
              aria-label="Filter by occasion"
              value={activeOccasion}
              onChange={(e) => handleOccasionChange(e.target.value)}
              className="bg-white border border-[#e6dfd3] rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[#1e241b] focus:outline-none cursor-pointer"
            >
              <option value="all">Occasion: All</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>

            <div className="inline-flex items-center gap-2 bg-white border border-[#e6dfd3] rounded-full px-3.5 py-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#5b6357]" />
              <label htmlFor="sort-bouquets" className="sr-only">
                Sort bouquets
              </label>
              <select
                id="sort-bouquets"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-[12px] font-medium text-[#1e241b] focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 4) * 50} className="h-full">
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl bg-white border border-[#e6dfd3] p-10 text-center max-w-lg mx-auto">
            <h2 className="text-[22px] font-normal text-[#1e241b]">
              No matching bouquets found
            </h2>
            <p className="mt-2 text-[14px] text-[#5b6357]">
              Try clearing your filter or search phrase to view our full floral
              collection.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("all");
                setActiveOccasion("all");
                setSearchParams({});
              }}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#4a5a36] text-white text-[13px] font-medium hover:bg-[#384628] transition-colors"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Collections;
