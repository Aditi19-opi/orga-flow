import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoMdArrowDropdown } from "react-icons/io";
import bigflowerImage from "../assets/bigflowerImage.jpg";

const Hero = () => {
  return (
    <section className="w-full px-4 md:px-[6%] py-6">
      <div className="flex flex-col-reverse md:flex-row items-center gap-6 md:gap-10">
        {/* LEFT CONTENT */}
        <div className="w-full md:w-1/2 flex flex-col gap-5">
          <h1 className="text-[2.2rem] md:text-[4rem] leading-[100%] text-[#50603b]">
            Thoughtful flowers for every moment
          </h1>

          <p className="text-[14px] md:text-[16px] text-gray-700 max-w-125">
            Premium bouquets, curated gifts, and personal touches that say what
            words can't.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex justify-center items-center gap-3 bg-[#50603b] text-white py-3 px-6 rounded-2xl">
              Shop bouquets
              <FaLongArrowAltRight />
            </button>

            <button className="border border-[#50603b] text-[#50603b] py-3 px-6 rounded-2xl">
              Explore collections
            </button>
          </div>

          {/* LOCATION */}
          <div className="flex items-center justify-center md:justify-between gap-2 border border-gray-300 rounded-2xl py-3 px-4 w-fit">
            <FaLocationDot className="text-[#50603b]" />

            <p className="text-[13px] md:text-[14px] whitespace-nowrap">
              Delivering to Moscow, Russia
            </p>

            <IoMdArrowDropdown />
          </div>
        </div>

        {/* IMAGE */}
        <div className="w-full md:w-1/2">
          <img
            src={bigflowerImage}
            alt=""
            className="w-full h-80 md:h-150 object-cover rounded-3xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
