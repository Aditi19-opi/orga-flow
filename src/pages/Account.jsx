import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Award, Heart, MapPin, ShoppingBag, Sparkles, User } from "lucide-react";
import Layout from "../components/Layout";
import { DELIVERY_ZONES } from "../data/storeData";
import { useStore } from "../context/StoreContext";

const TABS = [
  { id: "profile", label: "Studio Profile", icon: User },
  { id: "delivery", label: "Delivery & Wrapping", icon: MapPin },
  { id: "rewards", label: "Bloom Points", icon: Award },
];

const Account = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const {
    deliveryCity,
    setDeliveryCity,
    selectedTouch,
    cartCount,
    wishlist,
  } = useStore();

  return (
    <Layout>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14">
        <p className="font-editorial italic text-[16px] text-[#4a5a36]">
          Member Space
        </p>
        <h1 className="mt-1 text-[32px] sm:text-[40px] font-normal text-[#1e241b]">
          Account &amp; Preferences
        </h1>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
          {/* Left Navigation Rail */}
          <aside className="rounded-3xl bg-white border border-[#e6dfd3] p-3 space-y-1 shadow-xs">
            {TABS.map((tab) => {
              const TabIcon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[#4a5a36] text-white"
                      : "text-[#1e241b] hover:bg-[#fef9f5]"
                  }`}
                >
                  <TabIcon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Right Panel */}
          <div className="rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-8 shadow-[0_12px_36px_rgba(30,36,27,0.03)]">
            {activeTab === "profile" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-[24px] font-normal text-[#1e241b]">
                    Guest Atelier Overview
                  </h2>
                  <p className="mt-1 text-[14px] text-[#5b6357]">
                    Manage your saved floral selections, delivery zone, and
                    finishing preferences.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Link
                    to="/cart"
                    className="rounded-2xl bg-[#fef9f5] border border-[#e6dfd3] p-5 hover:border-[#4a5a36] transition-colors"
                  >
                    <ShoppingBag className="w-5 h-5 text-[#4a5a36]" />
                    <p className="mt-3 text-[22px] font-semibold text-[#1e241b] tabular-nums">
                      {cartCount}
                    </p>
                    <p className="text-[12px] text-[#5b6357]">Items in bag</p>
                  </Link>

                  <Link
                    to="/wishlist"
                    className="rounded-2xl bg-[#fef9f5] border border-[#e6dfd3] p-5 hover:border-[#4a5a36] transition-colors"
                  >
                    <Heart className="w-5 h-5 text-[#9f2f38]" />
                    <p className="mt-3 text-[22px] font-semibold text-[#1e241b] tabular-nums">
                      {wishlist.length}
                    </p>
                    <p className="text-[12px] text-[#5b6357]">
                      Saved in wishlist
                    </p>
                  </Link>

                  <Link
                    to="/gifts"
                    className="rounded-2xl bg-[#fef9f5] border border-[#e6dfd3] p-5 hover:border-[#4a5a36] transition-colors"
                  >
                    <Sparkles className="w-5 h-5 text-[#c99d56]" />
                    <p className="mt-3 text-[16px] font-medium text-[#1e241b] truncate">
                      {selectedTouch.title}
                    </p>
                    <p className="text-[12px] text-[#5b6357]">
                      Default finishing touch
                    </p>
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "delivery" && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-[24px] font-normal text-[#1e241b]">
                    Default Delivery City
                  </h2>
                  <p className="mt-1 text-[14px] text-[#5b6357]">
                    Choose where your bouquets should be dispatched.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {DELIVERY_ZONES.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setDeliveryCity(city)}
                      className={`px-4 py-2.5 rounded-full text-[13px] font-medium border transition-colors ${
                        deliveryCity === city
                          ? "bg-[#4a5a36] text-white border-[#4a5a36]"
                          : "bg-[#fef9f5] text-[#1e241b] border-[#e6dfd3] hover:border-[#4a5a36]"
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "rewards" && (
              <div className="space-y-4">
                <h2 className="text-[24px] font-normal text-[#1e241b]">
                  Bloom Points Status
                </h2>
                <p className="text-[14px] text-[#5b6357] leading-relaxed">
                  You start at the <strong>Seedling</strong> tier—earning
                  points on every order and unlocking exclusive member pricing.
                </p>
                <Link
                  to="/rewards"
                  className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#4a5a36] text-white text-[13px] font-medium hover:bg-[#384628] transition-colors"
                >
                  View all tier benefits
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Account;
