import React, { useCallback, useMemo, useState } from "react";
import { StoreContext } from "./StoreContext";
import { FINISHING_TOUCHES } from "../data/storeData";

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedTouchId, setSelectedTouchId] = useState(1);
  const [giftNote, setGiftNote] = useState("");
  const [deliveryCity, setDeliveryCity] = useState("Moscow, Russia");
  const [toastMessage, setToastMessage] = useState("");

  const showToast = useCallback((message) => {
    setToastMessage(message);
    window.clearTimeout(window.__orgaflowToastTimer);
    window.__orgaflowToastTimer = window.setTimeout(() => {
      setToastMessage("");
    }, 2600);
  }, []);

  const selectedTouch = useMemo(
    () =>
      FINISHING_TOUCHES.find((t) => t.id === selectedTouchId) ||
      FINISHING_TOUCHES[0],
    [selectedTouchId]
  );

  const addToCart = useCallback(
    (product, quantity = 1, customTouchTitle = null) => {
      const touchTitle = customTouchTitle || selectedTouch.title;
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.product.id === product.id && item.touchTitle === touchTitle
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [...prev, { product, quantity, touchTitle }];
      });
      showToast(`Added "${product.title}" to your bag`);
    },
    [selectedTouch, showToast]
  );

  const updateCartQuantity = useCallback((productId, touchTitle, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.touchTitle === touchTitle
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((productId, touchTitle) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.touchTitle === touchTitle)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast(`Removed "${product.title}" from wishlist`);
          return prev.filter((id) => id !== product.id);
        }
        showToast(`Saved "${product.title}" to wishlist`);
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + item.product.priceValue * item.quantity,
        0
      ),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      cartSubtotal,
      wishlist,
      selectedTouchId,
      selectedTouch,
      giftNote,
      deliveryCity,
      toastMessage,
      setSelectedTouchId,
      setGiftNote,
      setDeliveryCity,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
    }),
    [
      cart,
      cartCount,
      cartSubtotal,
      wishlist,
      selectedTouchId,
      selectedTouch,
      giftNote,
      deliveryCity,
      toastMessage,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};
