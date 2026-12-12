import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "../components/Layout";

const NotFound = () => {
  return (
    <Layout>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 text-center">
        <p className="font-editorial italic text-[18px] text-[#4a5a36]">
          404 &bull; Page Not Found
        </p>
        <h1 className="mt-2 text-[34px] sm:text-[46px] font-normal text-[#1e241b]">
          This stem could not be found
        </h1>
        <p className="mt-3 text-[15px] text-[#5b6357] max-w-md mx-auto">
          The page you are looking for may have moved or is out of season. Let
          us guide you back to our fresh bouquets.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#4a5a36] hover:bg-[#384628] text-white text-[13px] font-medium px-6 py-3 rounded-full transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/collections"
            className="inline-flex items-center border border-[#e6dfd3] bg-white hover:border-[#4a5a36] text-[#1e241b] text-[13px] font-medium px-6 py-3 rounded-full transition-colors"
          >
            Shop Collections
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
