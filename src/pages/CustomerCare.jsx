import React, { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  ShieldCheck,
  Truck,
} from "lucide-react";
import Layout from "../components/Layout";
import { STEM_CARE_STEPS } from "../data/storeData";

const FAQS = [
  {
    q: "How does same-day courier delivery in Moscow work?",
    a: "Orders confirmed during studio hours are hand-tied to order and dispatched in hydration-wrapped vessels via temperature-controlled couriers.",
  },
  {
    q: "How long will my bouquet stay fresh?",
    a: "With clean cool water refreshed every 48 hours and a fresh angled stem trim, our arrangements typically remain vibrant for 7 to 10 days.",
  },
  {
    q: "Can I add a handwritten message to my bouquet?",
    a: "Yes. Visit the Gifts & Add-ons Studio or select your preferred finishing touch on any bouquet page to include a cotton enclosure card.",
  },
  {
    q: "What is covered by your Satisfaction Guarantee?",
    a: "If blooms arrive damaged or fail to meet our studio freshness standard, reach out within 24 hours with a photo for a prompt replacement.",
  },
];

const CustomerCare = () => {
  const [openIdx, setOpenIdx] = useState(0);
  const [sent, setSent] = useState(false);

  return (
    <Layout>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14 space-y-14">
        <div>
          <p className="font-editorial italic text-[16px] text-[#4a5a36]">
            Customer Care
          </p>
          <h1 className="mt-1 text-[32px] sm:text-[42px] font-normal text-[#1e241b]">
            Delivery, Care &amp; Help Center
          </h1>
          <p className="mt-2 text-[14px] sm:text-[15px] text-[#5b6357] max-w-2xl">
            Everything you need to know about stem care, delivery windows, and
            studio support.
          </p>
        </div>

        {/* 3 Care Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-white border border-[#e6dfd3] p-5 flex items-start gap-3.5">
            <Truck className="w-5 h-5 text-[#4a5a36] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-[16px] font-medium text-[#1e241b]">
                Hydration Delivery
              </h2>
              <p className="mt-1 text-[13px] text-[#5b6357]">
                Stems travel in aquapacks so petals stay hydrated from atelier to
                doorstep.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#e6dfd3] p-5 flex items-start gap-3.5">
            <Clock className="w-5 h-5 text-[#4a5a36] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-[16px] font-medium text-[#1e241b]">
                Daily Studio Hours
              </h2>
              <p className="mt-1 text-[13px] text-[#5b6357]">
                Mon – Sun, 09:00 to 21:00 Moscow time for dispatch and support.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#e6dfd3] p-5 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#4a5a36] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-[16px] font-medium text-[#1e241b]">
                Freshness Guarantee
              </h2>
              <p className="mt-1 text-[13px] text-[#5b6357]">
                Backed by our quality promise on every stem and hand-tied wrap.
              </p>
            </div>
          </div>
        </div>

        {/* 4-Step Stem Care Guide */}
        <div className="rounded-3xl bg-[#f5efe6] border border-[#e6dfd3] p-6 sm:p-8">
          <p className="font-editorial italic text-[16px] text-[#4a5a36]">
            Botanical Care Ritual
          </p>
          <h2 className="mt-1 text-[26px] font-normal text-[#1e241b]">
            Four steps for lasting blooms
          </h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEM_CARE_STEPS.map((st) => (
              <div
                key={st.step}
                className="rounded-2xl bg-white border border-[#e6dfd3] p-5"
              >
                <span className="font-display text-[22px] text-[#4a5a36] font-light">
                  {st.step}
                </span>
                <h3 className="mt-2 text-[16px] font-medium text-[#1e241b]">
                  {st.title}
                </h3>
                <p className="mt-1.5 text-[13px] text-[#5b6357] leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 items-start">
          {/* FAQ Accordion */}
          <div className="space-y-3">
            <h2 className="text-[24px] font-normal text-[#1e241b] mb-4">
              Frequently Asked Questions
            </h2>
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white border border-[#e6dfd3] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[14px] sm:text-[15px] font-medium text-[#1e241b]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5b6357] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-[13px] text-[#5b6357] leading-relaxed border-t border-[#e6dfd3]/60 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Support Message Card */}
          <div className="rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-7">
            <h2 className="text-[22px] font-normal text-[#1e241b]">
              Send a Note to Our Florists
            </h2>
            {sent ? (
              <div className="mt-5 rounded-2xl bg-[#f5efe6] p-5 text-center space-y-2">
                <CheckCircle2 className="w-7 h-7 text-[#4a5a36] mx-auto" />
                <p className="text-[14px] font-medium text-[#1e241b]">
                  Message recorded
                </p>
                <p className="text-[12px] text-[#5b6357]">
                  Thank you for reaching out to OrgaFlow Customer Care.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-4 space-y-3.5"
              >
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  className="w-full rounded-xl border border-[#ded6c8] bg-[#fef9f5] px-4 py-2.5 text-[13px] focus:outline-none focus:border-[#4a5a36]"
                />
                <textarea
                  rows={4}
                  required
                  placeholder="How can our studio assist with your bouquet or delivery?"
                  className="w-full rounded-xl border border-[#ded6c8] bg-[#fef9f5] px-4 py-2.5 text-[13px] focus:outline-none focus:border-[#4a5a36] resize-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#4a5a36] hover:bg-[#384628] text-white text-[13px] font-medium py-3 transition-colors"
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CustomerCare;
