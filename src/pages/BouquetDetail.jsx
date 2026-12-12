import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronRight,
  Clock,
  Flower2,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import {
  BOUQUET_SIZES,
  FINISHING_TOUCHES,
  PRODUCTS,
} from "../data/storeData";
import { useStore } from "../context/StoreContext";

const BouquetDetail = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("signature");
  const [careOpen, setCareOpen] = useState(true);

  const {
    wishlist,
    toggleWishlist,
    addToCart,
    selectedTouchId,
    setSelectedTouchId,
    selectedTouch,
    deliveryCity,
  } = useStore();

  const product =
    PRODUCTS.find((p) => String(p.id) === String(id) || p.slug === id) ||
    PRODUCTS[0];

  const activeSizeObj =
    BOUQUET_SIZES.find((s) => s.key === selectedSize) || BOUQUET_SIZES[1];
  const adjustedPriceValue = Math.max(
    1200,
    product.priceValue + activeSizeObj.delta
  );
  const adjustedPriceLabel = `${adjustedPriceValue.toLocaleString("en-US")} ₽`;

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const isLiked = wishlist.includes(product.id);

  const handleAdd = () => {
    const sizedProduct = {
      ...product,
      title:
        activeSizeObj.key === "signature"
          ? product.title
          : `${product.title} (${activeSizeObj.label})`,
      price: adjustedPriceLabel,
      priceValue: adjustedPriceValue,
    };
    addToCart(sizedProduct, quantity, selectedTouch.title);
  };

  return (
    <Layout>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 md:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[12px] text-[#5b6357] mb-7"
        >
          <Link to="/" className="hover:text-[#4a5a36] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            to="/collections"
            className="hover:text-[#4a5a36] transition-colors"
          >
            Collections
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1e241b] font-medium">{product.title}</span>
        </nav>

        {/* Main Product Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-14 items-start">
          {/* Left: Framed Photo */}
          <div className="lg:sticky lg:top-28 rounded-3xl overflow-hidden bg-white border border-[#e6dfd3] p-3 shadow-[0_18px_46px_rgba(30,36,27,0.06)]">
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-[#f5efe6]">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/92 backdrop-blur-sm text-[11px] font-medium uppercase tracking-wider text-[#384628]">
                {product.collection}
              </span>
            </div>
          </div>

          {/* Right: Composition & Add to Bag */}
          <div className="flex flex-col gap-6">
            <div className="pb-5 border-b border-[#e6dfd3]">
              <div className="flex items-center justify-between gap-4">
                <p className="font-editorial italic text-[16px] text-[#4a5a36]">
                  {product.stems}
                </p>
                {product.palette && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-[#5b6357]">Palette:</span>
                    {product.palette.map((hex) => (
                      <span
                        key={hex}
                        style={{ backgroundColor: hex }}
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                      />
                    ))}
                  </div>
                )}
              </div>

              <h1 className="mt-1 text-[32px] sm:text-[40px] font-normal text-[#1e241b] leading-tight">
                {product.title}
              </h1>
              <p className="mt-3 text-[24px] font-semibold text-[#1e241b] tabular-nums">
                {adjustedPriceLabel}
              </p>
              <p className="mt-4 text-[15px] text-[#5b6357] leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Botanical Specifications Grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white border border-[#e6dfd3] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-[#5b6357]">
                  <Clock className="w-3.5 h-3.5 text-[#4a5a36]" />
                  <span>Vase Life</span>
                </div>
                <p className="mt-1 text-[13px] font-medium text-[#1e241b]">
                  {product.vaseLife || "7–9 days"}
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-[#e6dfd3] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-[#5b6357]">
                  <Sparkles className="w-3.5 h-3.5 text-[#4a5a36]" />
                  <span>Fragrance</span>
                </div>
                <p className="mt-1 text-[13px] font-medium text-[#1e241b]">
                  {product.fragrance || "Soft floral"}
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-[#e6dfd3] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-[#5b6357]">
                  <Flower2 className="w-3.5 h-3.5 text-[#4a5a36]" />
                  <span>Proportion</span>
                </div>
                <p className="mt-1 text-[13px] font-medium text-[#1e241b]">
                  {activeSizeObj.label}
                </p>
              </div>
            </div>

            {/* Bouquet Size Tier */}
            <div>
              <h2 className="text-[14px] font-medium text-[#1e241b] mb-2.5">
                Bouquet Proportion
              </h2>
              <div className="grid grid-cols-3 gap-2.5">
                {BOUQUET_SIZES.map((sz) => {
                  const active = sz.key === selectedSize;
                  return (
                    <button
                      key={sz.key}
                      type="button"
                      onClick={() => setSelectedSize(sz.key)}
                      className={`rounded-2xl border p-3 text-left transition-all ${
                        active
                          ? "bg-[#fef9f5] border-[#4a5a36] ring-1 ring-[#4a5a36]"
                          : "bg-white border-[#e6dfd3] hover:border-[#4a5a36]"
                      }`}
                    >
                      <p className="text-[13px] font-medium text-[#1e241b]">
                        {sz.label}
                      </p>
                      <p className="text-[11px] text-[#5b6357] mt-0.5">
                        {sz.stemNote}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Select Finishing Touch */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h2 className="text-[14px] font-medium text-[#1e241b]">
                  Select Finishing Touch
                </h2>
                <span className="text-[12px] text-[#5b6357]">
                  {selectedTouch.title} ({selectedTouch.priceLabel})
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {FINISHING_TOUCHES.map((touch) => {
                  const active = touch.id === selectedTouchId;
                  return (
                    <button
                      key={touch.id}
                      type="button"
                      onClick={() => setSelectedTouchId(touch.id)}
                      className={`px-3.5 py-2 rounded-full text-[12px] font-medium border transition-all duration-200 ${
                        active
                          ? "bg-[#4a5a36] text-white border-[#4a5a36]"
                          : "bg-white text-[#1e241b] border-[#e6dfd3] hover:border-[#4a5a36]"
                      }`}
                    >
                      {touch.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center bg-white border border-[#e6dfd3] rounded-full p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#f5efe6] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-9 text-center text-[14px] font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#f5efe6] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2.5 bg-[#4a5a36] hover:bg-[#384628] text-white text-[14px] font-medium py-3.5 px-7 rounded-full shadow-sm active:scale-[0.98] transition-all duration-200"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to bag &bull; {adjustedPriceLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
                aria-pressed={isLiked}
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  isLiked
                    ? "bg-[#f7d6d4] border-[#f7d6d4] text-[#9f2f38]"
                    : "bg-white border-[#e6dfd3] text-[#1e241b] hover:border-[#4a5a36]"
                }`}
              >
                <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Delivery & Care Accordion */}
            <div className="rounded-2xl bg-white border border-[#e6dfd3] p-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-3 border-b border-[#e6dfd3] text-[12px] text-[#5b6357]">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#4a5a36] shrink-0" />
                  <span>Same-day in {deliveryCity}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Flower2 className="w-4 h-4 text-[#4a5a36] shrink-0" />
                  <span>Daily harvested stems</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#4a5a36] shrink-0" />
                  <span>Freshness guaranteed</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCareOpen((prev) => !prev)}
                className="w-full flex items-center justify-between text-left text-[14px] font-medium text-[#1e241b]"
              >
                <span>Florist Care Notes</span>
                <span className="text-[12px] text-[#4a5a36]">
                  {careOpen ? "Hide" : "Show"}
                </span>
              </button>
              {careOpen && (
                <p className="text-[13px] text-[#5b6357] leading-relaxed">
                  {product.careNote}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Related Bouquets */}
        <section className="mt-16 pt-10 border-t border-[#e6dfd3]">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="font-editorial italic text-[15px] text-[#4a5a36]">
                Pair or Compare
              </p>
              <h2 className="text-[26px] font-normal text-[#1e241b]">
                You may also love
              </h2>
            </div>
            <Link
              to="/collections"
              className="text-[13px] font-medium text-[#4a5a36] hover:underline"
            >
              View full catalog
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default BouquetDetail;
