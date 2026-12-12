import React from "react";
import { useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";

const POLICIES = {
  terms: {
    title: "Terms & Conditions",
    body: "All OrgaFlow floral arrangements are handcrafted with seasonal botanicals. While exact stem silhouettes follow each collection's palette, minor seasonal substitutions of equal or higher botanical value may occur to preserve freshness.",
  },
  privacy: {
    title: "Privacy Policy",
    body: "We respect your privacy and collect only essential recipient delivery information, enclosure notes, and newsletter preferences strictly to fulfill your floral gifting experience.",
  },
  cookies: {
    title: "Cookie Policy",
    body: "Essential client-side preferences such as your chosen delivery city, saved wishlist items, and active shopping bag state remain local to your current session.",
  },
  refunds: {
    title: "Refund Policy",
    body: "Under our Satisfaction Guarantee, bouquets that arrive damaged or fall short of freshness expectations are eligible for a complimentary replacement or refund within 24 hours of delivery.",
  },
};

const Legal = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeKey = POLICIES[searchParams.get("tab")]
    ? searchParams.get("tab")
    : "terms";
  const current = POLICIES[activeKey];

  return (
    <Layout>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14">
        <p className="font-editorial italic text-[16px] text-[#4a5a36]">
          Studio Policies
        </p>
        <h1 className="mt-1 text-[32px] sm:text-[40px] font-normal text-[#1e241b]">
          Legal &amp; Care Standards
        </h1>

        <div className="mt-7 flex flex-wrap gap-2">
          {Object.entries(POLICIES).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSearchParams({ tab: key })}
              className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors ${
                activeKey === key
                  ? "bg-[#4a5a36] text-white"
                  : "bg-white border border-[#e6dfd3] text-[#1e241b] hover:border-[#4a5a36]"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <article className="mt-8 rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-10 max-w-3xl shadow-xs">
          <h2 className="text-[26px] font-normal text-[#1e241b]">
            {current.title}
          </h2>
          <p className="mt-4 text-[15px] text-[#5b6357] leading-relaxed">
            {current.body}
          </p>
        </article>
      </section>
    </Layout>
  );
};

export default Legal;
