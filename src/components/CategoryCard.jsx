import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const CategoryCard = ({ image, title, desc, slug }) => {
  const target = slug ? `/occasions/${slug}` : "/occasions";

  return (
    <Link
      to={target}
      aria-label={`Explore ${title} bouquets`}
      className="group relative flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-[#e6dfd3] shadow-[0_6px_20px_rgba(30,36,27,0.04)] hover:shadow-[0_18px_38px_rgba(30,36,27,0.09)] hover:-translate-y-1.5 transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f5efe6]">
        <img
          src={image}
          alt={`${title} floral arrangement`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1e241b]/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </div>

      <div className="flex items-center justify-between gap-3 p-4 flex-1">
        <div className="min-w-0">
          <h3 className="text-[17px] font-medium text-[#1e241b] group-hover:text-[#4a5a36] transition-colors truncate">
            {title}
          </h3>
          <p className="mt-1 text-[12px] sm:text-[13px] font-light text-[#5b6357] leading-snug line-clamp-2">
            {desc}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="shrink-0 w-9 h-9 rounded-full bg-[#f7d6d4] text-[#1e241b] group-hover:bg-[#4a5a36] group-hover:text-white flex items-center justify-center transition-all duration-300 group-hover:scale-105"
        >
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
};

export default CategoryCard;
