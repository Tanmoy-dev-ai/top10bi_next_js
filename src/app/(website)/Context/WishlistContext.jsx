"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products } from "../Data/Products";

const WishlistContext = createContext(null);
const WISHLIST_STORAGE_KEY = "exclusive-wishlist";
const DEFAULT_WISHLIST = [products[2]];

const getStoredWishlist = () => {
  try {
    const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : DEFAULT_WISHLIST;
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return DEFAULT_WISHLIST;
  }
};

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    // This intentional client-side hydration keeps the initial server render stable.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWishlistItems(getStoredWishlist());
  }, []);

  const saveWishlist = (itemsOrUpdater) => {
    setWishlistItems((currentItems) => {
      const nextItems =
        typeof itemsOrUpdater === "function"
          ? itemsOrUpdater(currentItems)
          : itemsOrUpdater;

      try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(nextItems));
      } catch {}

      return nextItems;
    });
  };

  const toggleWishlist = (product) => {
    saveWishlist((items) =>
      items.some((item) => item.name === product.name)
        ? items.filter((item) => item.name !== product.name)
        : [...items, product],
    );
  };

  const removeFromWishlist = (name) => {
    saveWishlist((items) => items.filter((item) => item.name !== name));
  };

  const wishlistCount = useMemo(() => wishlistItems.length, [wishlistItems]);

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount,
        toggleWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const wishlist = useContext(WishlistContext);

  if (!wishlist) {
    throw new Error("useWishlist must be used inside WishlistProvider");
  }

  return wishlist;
}
