import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaTiktok,
} from "react-icons/fa";
import { ArrowRight } from "lucide-react";
import flowLogo from "../assets/flow-logo.png";

const Footer = () => {
  return (
    <footer className="w-full bg-[#faf7f2] px-[6%] py-10">
      {/* Main Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2.2fr_0.9fr_1.4fr_1.4fr_1.2fr_2.1fr] gap-8 md:gap-10">
        {/* Logo Section */}
        <div className="flex flex-col gap-5">
          <div>
            <img
              src={flowLogo}
              alt="logo"
              className="w-1/2 sm:w-3/4 md:w-[90%] lg:w-full object-cover"
            />

            <p className="text-[13px] sm:text-[12px] text-gray-500 mt-2 leading-6">
              Thoughtful flowers. Meaningful moments.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 text-gray-700 text-lg md:text-[16px]">
            <FaInstagram className="cursor-pointer hover:text-black transition" />
            <FaFacebookF className="cursor-pointer hover:text-black transition" />
            <FaPinterestP className="cursor-pointer hover:text-black transition" />
            <FaTiktok className="cursor-pointer hover:text-black transition" />
          </div>
        </div>

        {/* Shop */}
        <div className="flex flex-col gap-3">
          <h2 className="font-semibold text-[16px]">Shop</h2>

          <ul className="flex flex-col gap-2 text-gray-500 text-[13px] sm:text-[12px]">
            <li>All Bouquets</li>
            <li>Collections</li>
            <li>Occasions</li>
            <li>Gifts & Add-ons</li>
            <li>Best Sellers</li>
          </ul>
        </div>

        {/* Customer Care */}
        <div className="flex flex-col gap-3">
          <h2 className="font-semibold text-[16px]">Customer Care</h2>

          <ul className="flex flex-col gap-2 text-gray-500 text-[13px] sm:text-[12px]">
            <li>Help Center</li>
            <li>Delivery Information</li>
            <li>Returns & Refunds</li>
            <li>Track Your Order</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* About */}
        <div className="flex flex-col gap-3">
          <h2 className="font-semibold text-[16px]">About OrgaFlow</h2>

          <ul className="flex flex-col gap-2 text-gray-500 text-[13px] sm:text-[12px]">
            <li>Our Story</li>
            <li>Sustainability</li>
            <li>Careers</li>
            <li>Press</li>
            <li>Corporate Gifts</li>
          </ul>
        </div>
        {/* {legal} */}
        <div className="flex flex-col gap-3">
          <h2 className="font-semibold text-[16px]">Legal</h2>
          <ul className="flex flex-col gap-2 text-gray-500 text-[13px] sm:text-[12px]">
            <li>Terms & Conditions</li>
            <li>Sustainability</li>
            <li>Careers</li>
            <li>Press</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-4">
          <h2 className="font-semibold text-[16px]">Stay in bloom</h2>

          <p className="text-[13px] sm:text-[12px] text-gray-500 leading-6">
            Subscribe for floral inspiration and exclusive offers.
          </p>

          {/* Input */}
          <div className="flex flex-col sm:flex-row items-center border border-gray-300 rounded-xl overflow-hidden bg-white mt-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 outline-none text-[13px]"
            />

            <button className="bg-[#5c6b3f] p-3 flex justify-center items-center text-white w-full sm:w-auto">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
