import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";

const CategoryCard = ({ image, title, desc }) => {
  return (
    <>
      <div className="rounded-2xl overflow-hidden shadow-2xl bg-white">
        <img
          src={image}
          alt={title}
          className="w-full h-44 sm:h-36 md:h-28 object-cover"
        />
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 gap-3">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg sm:text-base font-medium">{title}</h3>
            <p className="text-sm font-light text-gray-500">{desc}</p>
          </div>
          <button className="bg-[#f9d1d0] p-2 rounded-full flex items-center justify-center">
            <FaLongArrowAltRight className="text-[12px] sm:text-[14px]" />
          </button>
        </div>
      </div>
    </>
  );
};

export default CategoryCard;
