import React from "react";
import { FaPlus } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";

const ProductCard = ({ image, collection, title, price }) => {
  return (
    <div className="bg-white rounded overflow-hidden shadow-md p-2 sm:p-3">
      <div className="relative">
        <img
          src={image}
          alt=""
          className="w-full h-48 sm:h-56 md:h-60 lg:h-auto object-cover rounded"
        />
        <CiHeart className="absolute top-3 right-3 text-[18px] sm:text-[22px] md:text-[24px] text-white drop-shadow" />
      </div>
      <div className="p-2">
        <p className="text-[11px] sm:text-[10px] uppercase text-gray-400 font-light">
          {collection}
        </p>
        <h2 className="font-semibold text-[14px] sm:text-[14px] mt-1">
          {title}
        </h2>
        <p className="font-medium mt-1 text-[14px]">{price}</p>

        <div className="flex flex-col sm:flex-row justify-between gap-3 mt-3 items-center">
          <button className="border border-black rounded px-4 py-2 text-[10px] md:text-[12px] w-full sm:flex-1 text-center hover:bg-gray-50 transition">
            view details
          </button>
          <button className="bg-[#51623d] p-2 sm:p-3 rounded-full text-white flex items-center justify-center">
            <FaPlus className="text-[12px] sm:text-[14px]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
