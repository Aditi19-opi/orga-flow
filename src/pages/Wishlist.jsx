import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart } from "lucide-react";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../data/storeData";
import { useStore } from "../context/StoreContext";

const Wishlist = () => {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <Layout>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14">
        <p className="font-editorial italic text-[16px] text-[#4a5a36]">
          Saved Favorites
        </p>
        <div className="mt-1 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h1 className="text-[32px] sm:text-[40px] font-normal text-[#1e241b]">
            Your Wishlist
          </h1>
          <span className="text-[13px] text-[#5b6357] tabular-nums">
            {savedProducts.length}{" "}
            {savedProducts.length === 1 ? "saved bouquet" : "saved bouquets"}
          </span>
        </div>

        {savedProducts.length === 0 ? (
          <div className="mt-8 rounded-3xl bg-white border border-[#e6dfd3] p-10 sm:p-14 text-center max-w-xl mx-auto shadow-[0_12px_36px_rgba(30,36,27,0.03)]">
            <div className="w-14 h-14 rounded-2xl bg-[#f7d6d4]/60 text-[#9f2f38] flex items-center justify-center mx-auto">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="mt-4 text-[24px] font-normal text-[#1e241b]">
              No saved bouquets yet
            </h2>
            <p className="mt-2 text-[14px] text-[#5b6357]">
              Tap the heart icon on any arrangement to keep your favorite
              palettes handy for upcoming celebrations.
            </p>
            <Link
              to="/collections"
              className="mt-6 inline-flex items-center gap-2 bg-[#4a5a36] hover:bg-[#384628] text-white text-[13px] font-medium px-6 py-3 rounded-full transition-colors"
            >
              <span>Explore bouquets</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {savedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Wishlist;
