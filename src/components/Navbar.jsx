import React from "react";
import { FaAngleDown } from "react-icons/fa6";
import { CiSearch, CiUser, CiHeart, CiShoppingCart } from "react-icons/ci";
import flowLogo from "../assets/flow-logo.png";

const Navbar = () => {
  return (
    <>
      <nav className="flex md:flex-row md:justify-evenly justify-between  py-5 items-center bg-white">
        {/* logo text */}
        <img src={flowLogo} alt="logo" className="md:w-[15%] w-[50%]  object-cover" />
        {/* center */}
        <div className="hidden md:flex justify-evenly items-center gap-5 text-sm font-light">
          <h6>Home</h6>
          <div className="flex justify-center gap-1.5 items-center">
            <h6>Collection</h6>
            <FaAngleDown className="text-[8px]" />
          </div>
          <div className="flex justify-center gap-1.5 items-center">
            <h6>Occasions</h6>
            <FaAngleDown className="text-[8px]" />
          </div>
          <div className="flex justify-center gap-1.5 items-center">
            <h6>Gifts & Add-ons</h6>
            <FaAngleDown className="text-[8px]" />
          </div>
          <h6>Weddings</h6>
          <h6>Rewards</h6>
          <div className="flex justify-center gap-1.5 items-center">
            <h6>Gifts & Add-ons</h6>
            <FaAngleDown className="text-[8px]" />
          </div>
        </div>

        {/* search  */}
        <div className="hidden md:flex justify-evenly items-center gap-5 ">
          <div className="flex justify-between items-center border border-black p-1.5 rounded">
            <input
              type="text"
              placeholder="Search flowers, gifts..."
              className="text-[10px]"
            />
            <CiSearch />
          </div>
          <CiUser className="text-[21px]" />
          <CiHeart className="text-[21px]" />
          <CiShoppingCart className="text-[21px]" />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
