import React, { useState } from "react";
import { Calendar, Check, CheckCircle2, Sparkles } from "lucide-react";
import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import { WEDDING_SUITES } from "../data/storeData";

const TIMELINE = [
  {
    step: "01",
    title: "Vision & Moodboard",
    desc: "Share your venue palette, season, and architectural aesthetic.",
  },
  {
    step: "02",
    title: "Botanical Curation",
    desc: "Our lead florist proposes stem varieties, vessels, and table proportions.",
  },
  {
    step: "03",
    title: "Studio Installation",
    desc: "White-glove morning delivery and on-site floral styling on your wedding day.",
  },
];

const BRIDAL_PALETTES = [
  { name: "Ivory & Olive", swatches: ["#F7F3EB", "#DFDAD0", "#556445"] },
  { name: "Blush Peony", swatches: ["#F4D4D0", "#E48D88", "#657452"] },
  { name: "Autumn Velvet", swatches: ["#6E212E", "#C99D56", "#384628"] },
];

const Weddings = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  const handleInquiry = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  return (
    <Layout>
      {/* Atmospheric Atelier Banner */}
      <section className="bg-[#384628] text-[#fef9f5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <Reveal>
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#d6dbc0] mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>OrgaFlow Bridal Atelier</span>
              </div>
              <h1 className="text-[34px] sm:text-[48px] font-normal leading-[1.08]">
                Bespoke Florals for{" "}
                <span className="italic font-light text-[#d6dbc0]">
                  Unforgettable Ceremonies
                </span>
              </h1>
              <p className="mt-4 text-[15px] text-[#e6dfd3] leading-relaxed">
                From cascading phalaenopsis orchid bouquets to candlelit dining
                tablescapes, our studio designs living botanical compositions
                tailored to your celebration.
              </p>
            </div>
          </Reveal>

          {/* Bridal Palette Preview */}
          <div className="flex flex-wrap gap-3">
            {BRIDAL_PALETTES.map((pal) => (
              <div
                key={pal.name}
                className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 px-4 py-3"
              >
                <p className="text-[11px] text-[#d6dbc0] mb-1.5">{pal.name}</p>
                <div className="flex items-center gap-1.5">
                  {pal.swatches.map((hex) => (
                    <span
                      key={hex}
                      style={{ backgroundColor: hex }}
                      className="w-4 h-4 rounded-full border border-white/30"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wedding Suites Lookbook */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WEDDING_SUITES.map((suite, idx) => (
            <Reveal key={suite.id} delay={idx * 80}>
              <article className="h-full rounded-3xl overflow-hidden bg-white border border-[#e6dfd3] shadow-[0_10px_30px_rgba(30,36,27,0.04)] flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-[#f5efe6]">
                  <img
                    src={suite.image}
                    alt={suite.title}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#4a5a36] bg-[#f5efe6] px-3 py-1 rounded-full">
                      <Calendar className="w-3 h-3" />
                      {suite.timeline}
                    </span>
                    <h2 className="mt-3 text-[22px] font-normal text-[#1e241b]">
                      {suite.title}
                    </h2>
                    <p className="mt-2 text-[14px] text-[#5b6357] leading-relaxed">
                      {suite.desc}
                    </p>
                  </div>

                  {suite.includes && (
                    <ul className="pt-4 border-t border-[#e6dfd3] space-y-1.5">
                      {suite.includes.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-center gap-2 text-[12px] text-[#1e241b]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#4a5a36] shrink-0" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* 3-Step Timeline + Consultation Form */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 items-start">
          <div className="space-y-4">
            <p className="font-editorial italic text-[16px] text-[#4a5a36]">
              Our Process
            </p>
            <h2 className="text-[28px] sm:text-[32px] font-normal text-[#1e241b]">
              From Sketch to Ceremony
            </h2>
            <div className="mt-5 space-y-4">
              {TIMELINE.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white border border-[#e6dfd3] p-5 flex items-start gap-4"
                >
                  <span className="font-display text-[22px] text-[#4a5a36] font-light">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-medium text-[#1e241b]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#5b6357] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-8 shadow-[0_14px_36px_rgba(30,36,27,0.04)]">
            <h2 className="text-[24px] font-normal text-[#1e241b]">
              Request a Studio Consultation
            </h2>
            <p className="mt-1 text-[13px] text-[#5b6357]">
              Share your event date and floral vision to connect with our bridal
              team.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-[#f5efe6] border border-[#d6dbc0] p-6 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-[#4a5a36] mx-auto" />
                <h3 className="text-[18px] font-medium text-[#1e241b]">
                  Inquiry Noted, {name}
                </h3>
                <p className="text-[13px] text-[#5b6357]">
                  Our bridal floral specialists have recorded your requested
                  consultation preview.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setDate("");
                    setNotes("");
                  }}
                  className="mt-2 text-[12px] font-medium text-[#4a5a36] underline"
                >
                  Submit another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquiry} className="mt-6 space-y-4">
                <div>
                  <label className="block text-[12px] font-medium text-[#1e241b] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Elena & Mikhail"
                    className="w-full rounded-xl border border-[#ded6c8] bg-[#fef9f5] px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#4a5a36]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#1e241b] mb-1.5">
                    Estimated Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-[#ded6c8] bg-[#fef9f5] px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#4a5a36]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#1e241b] mb-1.5">
                    Palette &amp; Floral Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="White phalaenopsis orchids, ivory garden roses, olive branches..."
                    className="w-full rounded-xl border border-[#ded6c8] bg-[#fef9f5] px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#4a5a36] resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#4a5a36] hover:bg-[#384628] text-white text-[14px] font-medium py-3 transition-colors"
                >
                  Request Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Weddings;
