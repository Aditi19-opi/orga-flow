import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import Layout from "../components/Layout";
import { useStore } from "../context/StoreContext";

const Cart = () => {
  const {
    cart,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    deliveryCity,
    giftNote,
  } = useStore();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const formattedSubtotal = `${cartSubtotal.toLocaleString("en-US")} ₽`;
  const estimatedPoints = Math.round(cartSubtotal * 0.05);

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
  };

  return (
    <Layout>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14">
        <p className="font-editorial italic text-[16px] text-[#4a5a36]">
          Your Order
        </p>
        <h1 className="mt-1 text-[32px] sm:text-[40px] font-normal text-[#1e241b]">
          Shopping Bag
        </h1>

        {orderPlaced ? (
          <div className="mt-8 rounded-3xl bg-white border border-[#e6dfd3] p-10 text-center max-w-xl mx-auto shadow-xs space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#4a5a36] mx-auto" />
            <h2 className="text-[26px] font-normal text-[#1e241b]">
              Order Summary Prepared
            </h2>
            <p className="text-[14px] text-[#5b6357] leading-relaxed">
              Your bouquet selection for <strong>{deliveryCity}</strong> has
              been recorded in this storefront preview.
            </p>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 bg-[#4a5a36] hover:bg-[#384628] text-white text-[13px] font-medium px-6 py-3 rounded-full transition-colors"
            >
              <span>Continue exploring</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : cart.length === 0 ? (
          <div className="mt-8 rounded-3xl bg-white border border-[#e6dfd3] p-10 sm:p-14 text-center max-w-xl mx-auto shadow-[0_12px_36px_rgba(30,36,27,0.03)]">
            <div className="w-14 h-14 rounded-2xl bg-[#f5efe6] text-[#4a5a36] flex items-center justify-center mx-auto">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h2 className="mt-4 text-[24px] font-normal text-[#1e241b]">
              Your bag is currently empty
            </h2>
            <p className="mt-2 text-[14px] text-[#5b6357]">
              Discover hand-tied seasonal bouquets or explore curated occasion
              arrangements.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 bg-[#4a5a36] hover:bg-[#384628] text-white text-[13px] font-medium px-6 py-3 rounded-full transition-colors"
              >
                <span>Browse bouquets</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/occasions"
                className="inline-flex items-center border border-[#e6dfd3] hover:border-[#4a5a36] text-[#1e241b] text-[13px] font-medium px-6 py-3 rounded-full transition-colors"
              >
                Explore occasions
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 items-start">
            {/* Cart Items List */}
            <div className="space-y-4">
              {cart.map((item) => (
                <article
                  key={`${item.product.id}-${item.touchTitle}`}
                  className="rounded-2xl bg-white border border-[#e6dfd3] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-xs"
                >
                  <Link
                    to={`/bouquets/${item.product.id}`}
                    className="w-24 h-28 rounded-xl overflow-hidden bg-[#f5efe6] shrink-0"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-[#5b6357]">
                      {item.product.collection}
                    </p>
                    <Link to={`/bouquets/${item.product.id}`}>
                      <h2 className="text-[18px] font-medium text-[#1e241b] hover:text-[#4a5a36] transition-colors">
                        {item.product.title}
                      </h2>
                    </Link>
                    <p className="mt-1 text-[12px] text-[#5b6357]">
                      Finishing touch:{" "}
                      <span className="font-medium text-[#384628]">
                        {item.touchTitle}
                      </span>
                    </p>
                    <p className="mt-2 text-[15px] font-semibold text-[#1e241b] tabular-nums">
                      {item.product.price}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <div className="inline-flex items-center bg-[#fef9f5] border border-[#e6dfd3] rounded-full p-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(
                            item.product.id,
                            item.touchTitle,
                            -1
                          )
                        }
                        aria-label="Decrease quantity"
                        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-[13px] font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(
                            item.product.id,
                            item.touchTitle,
                            1
                          )
                        }
                        aria-label="Increase quantity"
                        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removeFromCart(item.product.id, item.touchTitle)
                      }
                      aria-label={`Remove ${item.product.title}`}
                      className="p-2 rounded-full text-[#5b6357] hover:bg-[#f7d6d4]/60 hover:text-[#9f2f38] transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Sticky Order Summary */}
            <aside className="lg:sticky lg:top-28 rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-7 shadow-[0_14px_36px_rgba(30,36,27,0.04)] space-y-5">
              <h2 className="text-[22px] font-normal text-[#1e241b]">
                Order Summary
              </h2>

              <div className="flex items-center gap-2 text-[13px] text-[#5b6357] bg-[#f5efe6] rounded-xl px-3.5 py-2.5">
                <MapPin className="w-4 h-4 text-[#4a5a36] shrink-0" />
                <span>Delivering to {deliveryCity}</span>
              </div>

              {giftNote.trim() && (
                <div className="rounded-xl border border-dashed border-[#c99d56] bg-[#fef9f5] p-3">
                  <p className="text-[11px] uppercase tracking-wider text-[#5b6357]">
                    Enclosure Note
                  </p>
                  <p className="mt-1 font-editorial italic text-[16px] text-[#1e241b]">
                    &ldquo;{giftNote.trim()}&rdquo;
                  </p>
                </div>
              )}

              <div className="space-y-2.5 pt-2 border-t border-[#e6dfd3] text-[14px]">
                <div className="flex justify-between text-[#5b6357]">
                  <span>Bouquets subtotal</span>
                  <span className="font-medium text-[#1e241b] tabular-nums">
                    {formattedSubtotal}
                  </span>
                </div>
                <div className="flex justify-between text-[#5b6357]">
                  <span>Courier delivery</span>
                  <span className="text-[#4a5a36] font-medium">
                    Complimentary
                  </span>
                </div>
                <div className="flex justify-between text-[#5b6357]">
                  <span>Bloom Points earned</span>
                  <span className="text-[#4a5a36] font-medium tabular-nums">
                    +{estimatedPoints} pts
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#e6dfd3] flex items-baseline justify-between">
                <span className="text-[15px] font-medium text-[#1e241b]">
                  Total
                </span>
                <span className="text-[22px] font-semibold text-[#1e241b] tabular-nums">
                  {formattedSubtotal}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full rounded-full bg-[#4a5a36] hover:bg-[#384628] text-white text-[14px] font-medium py-3.5 transition-colors"
              >
                Complete Order Preview
              </button>
            </aside>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Cart;
