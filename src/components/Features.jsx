import React from "react";
import { PiFlowerTulipBold } from "react-icons/pi";
import giftbox from "../assets/gift-box.png";
import { FaLongArrowAltRight } from "react-icons/fa";

const Features = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[3fr_2fr] w-[90%] mx-auto mt-[3em] gap-6 md:gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div className="flex flex-col sm:flex-row justify-center sm:items-start items-center gap-2.5">
          <PiFlowerTulipBold className="text-[36px] sm:text-[44px] md:text-[50px] text-[#c9ccc3]" />
          <div className="flex flex-col gap-1 text-center sm:text-left">
            <h2 className="text-[16px] md:text-[20px] font-light">
              Fresh blooms
            </h2>
            <p className="text-[12px] md:text-[12px]">
              Handpicked daily from trusted growers
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-center sm:items-start items-center gap-2.5">
          <PiFlowerTulipBold className="text-[36px] sm:text-[44px] md:text-[50px] text-[#c9ccc3]" />
          <div className="flex flex-col gap-1 text-center sm:text-left">
            <h2 className="text-[16px] md:text-[20px] font-light">
              Same-day delivery
            </h2>
            <p className="text-[12px] md:text-[12px]">
              Fast delivery when you need it most
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-center sm:items-start items-center gap-2.5">
          <PiFlowerTulipBold className="text-[36px] sm:text-[44px] md:text-[50px] text-[#c9ccc3]" />
          <div className="flex flex-col gap-1 text-center sm:text-left">
            <h2 className="text-[16px] md:text-[20px] font-light">
              Satisfaction guaranteed
            </h2>
            <p className="text-[12px] md:text-[12px]">
              Quality blooms or your money back
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#d2d6b3] rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* left */}
        <div className="flex items-center gap-4 flex-1 w-full">
          <img
            src={giftbox}
            className="w-1/4 sm:w-1/5 md:w-[22%] object-contain"
            alt=""
          />

          <div>
            <h3 className="text-[14px] md:text-[19px] font-light">
              Bloom Points Rewards
            </h3>

            <p className="text-[12px] md:text-[12px]">
              Earn points on every order and unlock exclusive prices
            </p>
          </div>
        </div>

        {/* right */}
        <div className="bg-white px-4 py-3 rounded-3xl flex items-center gap-2 whitespace-nowrap w-full sm:w-auto">
          <button className="text-[12px] sm:text-[12px] w-full sm:w-auto text-left">
            Join now
          </button>

          <FaLongArrowAltRight className="text-[14px]" />
        </div>
      </div>
    </div>
  );
};

export default Features;
