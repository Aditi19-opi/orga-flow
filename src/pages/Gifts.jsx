import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Feather, Plus, Sparkles } from "lucide-react";
import Layout from "../components/Layout";
import PersonalizedCard from "../components/PersonalizedCard";
import Reveal from "../components/Reveal";
import { FINISHING_TOUCHES, GIFT_ADDONS } from "../data/storeData";
import { useStore } from "../context/StoreContext";

const Gifts = () => {
  const {
    selectedTouchId,
    setSelectedTouchId,
    selectedTouch,
    giftNote,
    setGiftNote,
    addToCart,
  } = useStore();

  return (
    <Layout>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14 space-y-14">
        <div>
          <Reveal>
            <p className="font-editorial italic text-[16px] text-[#4a5a36]">
              Gifts &amp; Add-ons Studio
            </p>
            <h1 className="mt-1 text-[32px] sm:text-[42px] font-normal text-[#1e241b] leading-tight">
              Make Every Bouquet Personal
            </h1>
            <p className="mt-2 text-[14px] sm:text-[15px] text-[#5b6357] max-w-2xl">
              Customize your presentation with tactile wraps, silk ribbons, wax
              seals, a handwritten cotton enclosure card, and curated keepsakes.
            </p>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8 items-start">
            {/* Left: Step 1 & Step 2 Studio Controls */}
            <div className="space-y-6">
              <div className="rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-7 shadow-[0_12px_32px_rgba(30,36,27,0.03)]">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="text-[20px] font-normal text-[#1e241b]">
                    1. Choose Wrapping &amp; Keepsake
                  </h2>
                  <span className="text-[12px] text-[#4a5a36] font-medium">
                    {selectedTouch.priceLabel}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {FINISHING_TOUCHES.map((touch) => (
                    <PersonalizedCard
                      key={touch.id}
                      image={touch.image}
                      title={touch.title}
                      priceLabel={touch.priceLabel}
                      selected={selectedTouchId === touch.id}
                      onSelect={() => setSelectedTouchId(touch.id)}
                    />
                  ))}
                </div>
                <p className="mt-4 text-[13px] text-[#5b6357]">
                  <strong className="text-[#1e241b] font-medium">
                    {selectedTouch.title}:
                  </strong>{" "}
                  {selectedTouch.subtitle}
                </p>
              </div>

              <div className="rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-7 shadow-[0_12px_32px_rgba(30,36,27,0.03)]">
                <div className="flex items-center gap-2 mb-3">
                  <Feather className="w-4 h-4 text-[#4a5a36]" />
                  <h2 className="text-[20px] font-normal text-[#1e241b]">
                    2. Compose Enclosure Note
                  </h2>
                </div>
                <p className="text-[13px] text-[#5b6357] mb-3">
                  Transcribed by hand onto textured cotton cardstock and sealed
                  with our botanical crest.
                </p>
                <textarea
                  rows={4}
                  maxLength={220}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Write a personal note to accompany your bouquet..."
                  aria-label="Gift enclosure message"
                  className="w-full rounded-2xl border border-[#ded6c8] bg-[#fef9f5] p-4 text-[14px] text-[#1e241b] placeholder:text-[#868d81] focus:outline-none focus:border-[#4a5a36] focus:ring-2 focus:ring-[#4a5a36]/15 resize-none"
                />
                <div className="mt-2 flex items-center justify-between text-[11px] text-[#5b6357]">
                  <span>Handwritten enclosure included</span>
                  <span className="tabular-nums">{giftNote.length}/220</span>
                </div>
              </div>
            </div>

            {/* Right: Live Keepsake Preview Card */}
            <aside className="lg:sticky lg:top-28 rounded-3xl bg-[#f5efe6] border border-[#e6dfd3] p-6 sm:p-8 shadow-[0_16px_40px_rgba(30,36,27,0.05)]">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#4a5a36]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Live Studio Preview</span>
              </div>
              <h2 className="mt-1 text-[24px] font-normal text-[#1e241b]">
                Your Presentation Suite
              </h2>

              <div className="mt-6 rounded-2xl bg-white border border-[#e6dfd3] p-6 shadow-xs space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b border-[#e6dfd3]">
                  <div className="w-12 h-12 rounded-xl bg-[#f5efe6] p-2 shrink-0">
                    <img
                      src={selectedTouch.image}
                      alt={selectedTouch.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#5b6357]">
                      Selected Finish
                    </p>
                    <p className="text-[16px] font-medium text-[#1e241b]">
                      {selectedTouch.title}
                    </p>
                    <p className="text-[12px] text-[#4a5a36]">
                      {selectedTouch.priceLabel}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#5b6357] mb-2">
                    Cotton Card Preview
                  </p>
                  <div className="min-h-[120px] rounded-xl bg-[#fef9f5] border border-dashed border-[#c99d56] p-4 flex items-center justify-center text-center">
                    <p className="font-editorial italic text-[20px] text-[#1e241b] leading-relaxed">
                      {giftNote.trim()
                        ? `“${giftNote.trim()}”`
                        : "“Thinking of you with fresh seasonal blooms.”"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/collections"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#4a5a36] hover:bg-[#384628] text-white text-[13px] font-medium py-3 px-5 rounded-full transition-colors"
                >
                  <span>Choose a bouquet</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/cart"
                  className="inline-flex items-center justify-center border border-[#ded6c8] bg-white hover:border-[#4a5a36] text-[#1e241b] text-[13px] font-medium py-3 px-5 rounded-full transition-colors"
                >
                  View bag
                </Link>
              </div>
            </aside>
          </div>
        </div>

        {/* Curated Botanical Keepsake Add-ons */}
        <div className="pt-8 border-t border-[#e6dfd3]">
          <div className="mb-6">
            <p className="font-editorial italic text-[16px] text-[#4a5a36]">
              Curated Pairings
            </p>
            <h2 className="text-[26px] sm:text-[32px] font-normal text-[#1e241b]">
              Keepsakes, Vessels &amp; Scents
            </h2>
            <p className="mt-1 text-[14px] text-[#5b6357]">
              Pair any fresh bouquet with ceramic vessels, botanical soy
              candles, or precision florist tools.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GIFT_ADDONS.map((addon) => (
              <article
                key={addon.id}
                className="rounded-2xl bg-white border border-[#e6dfd3] p-3.5 flex flex-col justify-between gap-4 shadow-xs hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#f5efe6]">
                    <img
                      src={addon.image}
                      alt={addon.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-3 text-[10px] uppercase tracking-wider text-[#5b6357]">
                    {addon.collection}
                  </p>
                  <h3 className="mt-1 text-[17px] font-medium text-[#1e241b]">
                    {addon.title}
                  </h3>
                  <p className="mt-1 text-[12px] text-[#5b6357] leading-relaxed">
                    {addon.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#e6dfd3]/70">
                  <div>
                    <p className="text-[15px] font-semibold text-[#1e241b] tabular-nums">
                      {addon.price}
                    </p>
                    <p className="text-[11px] text-[#5b6357]">{addon.stems}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(addon, 1, "Atelier Gift Box")}
                    aria-label={`Add ${addon.title} to bag`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#4a5a36] hover:bg-[#384628] text-white text-[12px] font-medium transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Gifts;
