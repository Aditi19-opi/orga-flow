import React from "react";
import { Link } from "react-router-dom";
import { Heart, Plus } from "lucide-react";
import { useStore } from "../context/StoreContext";

const ProductCard = ({
  id,
  image,
  collection,
  title,
  price,
  priceValue,
  stems,
  product,
}) => {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  const productObj = product || {
    id: id ?? title,
    image,
    collection,
    title,
    price,
    priceValue:
      priceValue ?? (Number(String(price).replace(/[^\d]/g, "")) || 6490),
    stems: stems || "Seasonal arrangement",
  };

  const isLiked = wishlist.includes(productObj.id);
  const detailPath = `/bouquets/${productObj.id}`;

  return (
    <article className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-[#e6dfd3] shadow-[0_6px_20px_rgba(30,36,27,0.04)] hover:shadow-[0_20px_42px_rgba(30,36,27,0.10)] hover:-translate-y-1.5 transition-all duration-300 ease-out p-3">
      {/* Bouquet Image Container */}
      <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-[#f5efe6]">
        <Link to={detailPath} className="block w-full h-full">
          <img
            src={productObj.image}
            alt={productObj.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Collection Pill Badge */}
        <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-sm text-[10px] font-medium tracking-wider uppercase text-[#384628] shadow-xs">
          {productObj.collection.replace(" COLLECTION", "")}
        </span>

        {/* Wishlist Heart Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(productObj)}
          aria-label={
            isLiked
              ? `Remove ${productObj.title} from wishlist`
              : `Save ${productObj.title} to wishlist`
          }
          aria-pressed={isLiked}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36] ${
            isLiked
              ? "bg-[#f7d6d4] text-[#9f2f38] shadow-sm"
              : "bg-black/25 text-white hover:bg-white hover:text-[#1e241b]"
          }`}
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-200 ${
              isLiked ? "fill-current scale-110" : ""
            }`}
          />
        </button>

        {/* Vase Life Hint Pill */}
        {productObj.vaseLife && (
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#1e241b]/70 backdrop-blur-xs text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Vase life: {productObj.vaseLife}
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="pt-3.5 px-1 pb-1 flex flex-col flex-1 justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] uppercase tracking-widest text-[#5b6357] font-medium truncate">
              {productObj.collection}
            </p>
            {productObj.palette && (
              <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                {productObj.palette.map((hex) => (
                  <span
                    key={hex}
                    style={{ backgroundColor: hex }}
                    className="w-2.5 h-2.5 rounded-full border border-black/10"
                  />
                ))}
              </div>
            )}
          </div>

          <Link to={detailPath} className="block">
            <h3 className="font-medium text-[18px] text-[#1e241b] mt-1 group-hover:text-[#4a5a36] transition-colors line-clamp-1">
              {productObj.title}
            </h3>
          </Link>

          {productObj.description && (
            <p className="mt-1 text-[12px] text-[#5b6357] line-clamp-2 leading-relaxed">
              {productObj.description}
            </p>
          )}

          <div className="mt-2.5 flex items-baseline justify-between gap-2">
            <p className="font-semibold text-[16px] text-[#1e241b] tabular-nums">
              {productObj.price}
            </p>
            {productObj.stems && (
              <span className="text-[11px] text-[#5b6357] truncate">
                {productObj.stems}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to={detailPath}
            className="flex-1 border border-[#ded6c8] hover:border-[#4a5a36] hover:bg-[#fef9f5] text-[#1e241b] rounded-full px-3.5 py-2 text-[12px] font-medium text-center whitespace-nowrap transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36]"
          >
            View details
          </Link>
          <button
            type="button"
            onClick={() => addToCart(productObj, 1)}
            aria-label={`Add ${productObj.title} to shopping bag`}
            className="w-9 h-9 shrink-0 rounded-full bg-[#4a5a36] hover:bg-[#384628] text-white flex items-center justify-center shadow-xs hover:shadow-md active:scale-90 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36]"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
