import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaTiktok,
} from "react-icons/fa";
import { ArrowRight, Check } from "lucide-react";
import flowLogo from "../assets/flow-logo.png";
import Reveal from "./Reveal";

const FOOTER_COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "All Bouquets", to: "/collections" },
      { label: "Collections", to: "/collections" },
      { label: "Occasions", to: "/occasions" },
      { label: "Gifts & Add-ons", to: "/gifts" },
      { label: "Weddings", to: "/weddings" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "Help Center", to: "/care" },
      { label: "Delivery Information", to: "/care" },
      { label: "Returns & Refunds", to: "/care" },
      { label: "Track Your Order", to: "/account" },
      { label: "Contact Us", to: "/care" },
    ],
  },
  {
    title: "About OrgaFlow",
    links: [
      { label: "Our Story", to: "/about" },
      { label: "Sustainability", to: "/about" },
      { label: "Bloom Rewards", to: "/rewards" },
      { label: "Corporate Gifts", to: "/gifts" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", to: "/legal?tab=terms" },
      { label: "Privacy Policy", to: "/legal?tab=privacy" },
      { label: "Cookie Policy", to: "/legal?tab=cookies" },
      { label: "Refund Policy", to: "/legal?tab=refunds" },
    ],
  },
];

const SOCIAL_LINKS = [
  { label: "Instagram", Icon: FaInstagram, to: "/about" },
  { label: "Facebook", Icon: FaFacebookF, to: "/about" },
  { label: "Pinterest", Icon: FaPinterestP, to: "/collections" },
  { label: "TikTok", Icon: FaTiktok, to: "/occasions" },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="w-full bg-[#f5efe6] border-t border-[#e6dfd3] mt-6">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-14">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.8fr_repeat(4,1fr)_1.8fr] gap-8 lg:gap-10">
            {/* Brand Column */}
            <div className="flex flex-col gap-5">
              <div>
                <Link to="/" aria-label="OrgaFlow Home" className="inline-block">
                  <img
                    src={flowLogo}
                    alt="OrgaFlow logo"
                    loading="lazy"
                    className="h-10 w-auto object-contain"
                  />
                </Link>

                <p className="font-editorial italic text-[16px] text-[#384628] mt-3">
                  Thoughtful flowers. Meaningful moments.
                </p>
                <p className="text-[12px] text-[#5b6357] mt-1.5 leading-relaxed max-w-xs">
                  Artisanal floral studio crafting hand-tied bouquets and
                  keepsakes in Moscow.
                </p>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => {
                  const SocialIcon = social.Icon;
                  return (
                    <Link
                      key={social.label}
                      to={social.to}
                      aria-label={social.label}
                      className="w-9 h-9 rounded-full bg-white border border-[#e6dfd3] text-[#1e241b] hover:bg-[#4a5a36] hover:text-white hover:border-[#4a5a36] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36]"
                    >
                      <SocialIcon className="w-3.5 h-3.5" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Navigation Link Columns */}
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <h2 className="font-medium text-[15px] text-[#1e241b]">
                  {col.title}
                </h2>
                <ul className="flex flex-col gap-2 text-[#5b6357] text-[13px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="hover:text-[#4a5a36] transition-colors inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter Column */}
            <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-1">
              <h2 className="font-medium text-[15px] text-[#1e241b]">
                Stay in bloom
              </h2>
              <p className="text-[13px] text-[#5b6357] leading-relaxed">
                Subscribe for seasonal floral inspiration and exclusive member
                offers.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-1 flex items-center bg-white border border-[#ded6c8] focus-within:border-[#4a5a36] focus-within:ring-2 focus-within:ring-[#4a5a36]/15 rounded-full p-1 transition-all duration-200"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  aria-label="Email address for newsletter"
                  className="w-full px-3.5 py-2 bg-transparent outline-none text-[13px] text-[#1e241b] placeholder:text-[#868d81]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="shrink-0 w-9 h-9 rounded-full bg-[#4a5a36] hover:bg-[#384628] text-white flex items-center justify-center transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36]"
                >
                  {subscribed ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </form>

              {subscribed && (
                <p className="text-[12px] text-[#4a5a36] font-medium">
                  Thank you for subscribing to OrgaFlow updates.
                </p>
              )}
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-10 pt-6 border-t border-[#e6dfd3] flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#5b6357]">
            <p>
              &copy; {new Date().getFullYear()} OrgaFlow Botanical Studio. All
              rights reserved.
            </p>
            <p className="font-editorial italic text-[14px] text-[#384628]">
              Crafted with fresh seasonal stems
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
};

export default Footer;
