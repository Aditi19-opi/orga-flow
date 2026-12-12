import React from "react";
import { Check } from "lucide-react";

const PersonalizedCard = ({
  image,
  title,
  priceLabel,
  selected = false,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group relative w-full h-full rounded-2xl p-3 flex flex-col items-center justify-between gap-2 border text-center transition-all duration-200 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36] ${
        selected
          ? "bg-[#fef9f5] border-[#4a5a36] ring-1 ring-[#4a5a36] shadow-sm"
          : "bg-white border-[#e6dfd3] hover:border-[#c99d56] hover:bg-[#fef9f5]/70 hover:-translate-y-0.5"
      }`}
    >
      {selected && (
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#4a5a36] text-white flex items-center justify-center"
        >
          <Check className="w-2.5 h-2.5" strokeWidth={3} />
        </span>
      )}

      <div className="w-12 h-12 rounded-xl bg-[#f5efe6] flex items-center justify-center p-2 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <div className="w-full">
        <span className="block text-[12px] font-medium text-[#1e241b] leading-tight truncate">
          {title}
        </span>
        {priceLabel && (
          <span className="block mt-0.5 text-[10px] text-[#5b6357] truncate">
            {priceLabel}
          </span>
        )}
      </div>
    </button>
  );
};

export default PersonalizedCard;
