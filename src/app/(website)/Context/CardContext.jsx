"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

const CART_STORAGE_KEY = "exclusive-cart";
const CART_TOTAL_STORAGE_KEY = "exclusive-cart-total";
const CART_DISCOUNT_STORAGE_KEY = "exclusive-cart-discount";
const ORDERS_STORAGE_KEY = "exclusive-orders";
const LAST_ORDER_STORAGE_KEY = "exclusive-last-order";
const CANCELLED_ORDERS_STORAGE_KEY = "exclusive-cancelled-orders";

const getStoredCart = () => {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const getStoredDiscount = () => {
  try {
    const discount = Number(localStorage.getItem(CART_DISCOUNT_STORAGE_KEY));
    return discount >= 0 && discount <= 1 ? discount : 0;
  } catch {
    return 0;
  }
};

const getStoredCartTotal = () => {
  try {
    const saved = localStorage.getItem(CART_TOTAL_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : null;
    return Array.isArray(parsed) ? parsed : getStoredCart();
  } catch {
    return getStoredCart();
  }
};

const getStoredOrders = () => {
  try {
    const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const getStoredCancelledOrders = () => {
  try {
    const saved = localStorage.getItem(CANCELLED_ORDERS_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    if (!Array.isArray(parsed)) return [];

    const seen = new Set();

    return parsed.filter((order) => {
      const key = order.id ?? JSON.stringify(order);

      if (seen.has(key)) return false;

      seen.add(key);
      return true;
    });
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [cartTotalItems, setCartTotalItems] = useState([]);
  const [cartDiscount, setCartDiscountState] = useState(0);
  const [completedOrders, setCompletedOrders] = useState([]);
  const [cancelledOrders, setCancelledOrders] = useState([]);

  useEffect(() => {
    // This intentional client-side hydration keeps the initial server render stable.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCartItems(getStoredCart());
    setCartTotalItems(getStoredCartTotal());
    setCartDiscountState(getStoredDiscount());
    setCompletedOrders(getStoredOrders());
    setCancelledOrders(getStoredCancelledOrders());
  }, []);

  const saveCart = (itemsOrUpdater) => {
    setCartItems((currentItems) => {
      const nextItems =
        typeof itemsOrUpdater === "function"
          ? itemsOrUpdater(currentItems)
          : itemsOrUpdater;

      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
      } catch {}

      return nextItems;
    });
  };

  const addToCart = (product, quantity = 1) => {
    const safeQuantity = Math.max(1, Number(quantity) || 1);

    saveCart((items) =>
      items.some((item) => item.name === product.name)
        ? items.map((item) =>
            item.name === product.name
              ? { ...item, quantity: item.quantity + safeQuantity }
              : item,
          )
        : [...items, { ...product, quantity: safeQuantity }],
    );
  };

  const updateCart = (items) => {
    const updatedItems = items.filter((item) => item.quantity > 0);

    saveCart(updatedItems);
    setCartTotalItems(updatedItems);

    try {
      localStorage.setItem(
        CART_TOTAL_STORAGE_KEY,
        JSON.stringify(updatedItems),
      );
    } catch {}
  };

  const removeFromCart = (name) => {
    const remainingItems = cartItems.filter((item) => item.name !== name);

    saveCart(remainingItems);

    if (remainingItems.length === 0) {
      setCartTotalItems([]);

      try {
        localStorage.setItem(CART_TOTAL_STORAGE_KEY, "[]");
      } catch {}
    }
  };

  const clearCart = () => {
    setCartItems([]);
    setCartTotalItems([]);

    try {
      localStorage.setItem(CART_STORAGE_KEY, "[]");
      localStorage.setItem(CART_TOTAL_STORAGE_KEY, "[]");
    } catch {}
  };

  const completeOrder = ({ items, discount = 0, total, billingDetails }) => {
    const order = {
      id: `order-${Date.now()}`,
      placedAt: new Date().toISOString(),
      items: items.map((item) => ({ ...item })),
      discount,
      total,
      billingDetails,
    };

    setCompletedOrders((currentOrders) => {
      const nextOrders = [order, ...currentOrders];

      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(nextOrders));
        localStorage.setItem(LAST_ORDER_STORAGE_KEY, JSON.stringify(order));
      } catch {}

      return nextOrders;
    });
    clearCart();
  };

  const cancelOrder = (orderId) => {
    const orderToCancel = completedOrders.find((order) => order.id === orderId);

    if (!orderToCancel) return;

    const remainingOrders = completedOrders.filter(
      (order) => order.id !== orderId,
    );
    const cancelledOrder = {
      ...orderToCancel,
      cancelledAt: new Date().toISOString(),
    };

    setCompletedOrders(remainingOrders);
    setCancelledOrders((currentCancelledOrders) => {
      if (currentCancelledOrders.some((order) => order.id === orderId)) {
        return currentCancelledOrders;
      }

      const nextCancelledOrders = [cancelledOrder, ...currentCancelledOrders];

      try {
        localStorage.setItem(
          CANCELLED_ORDERS_STORAGE_KEY,
          JSON.stringify(nextCancelledOrders),
        );
      } catch {}

      return nextCancelledOrders;
    });

    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(remainingOrders));
    } catch {}
  };

  const clearCancelledOrders = () => {
    // Clear both the in-memory list and the persisted history. Removing the
    // key prevents an old serialized list from being restored after reload.
    setCancelledOrders(() => []);

    try {
      localStorage.removeItem(CANCELLED_ORDERS_STORAGE_KEY);
    } catch {}
  };

  const deleteCancelledOrder = (orderId, cancelledAt, orderIndex) => {
    setCancelledOrders((currentOrders) => {
      const nextOrders = currentOrders.filter(
        (order, index) =>
          index !== orderIndex &&
          !(order.id === orderId && order.cancelledAt === cancelledAt),
      );

      try {
        if (nextOrders.length === 0) {
          localStorage.removeItem(CANCELLED_ORDERS_STORAGE_KEY);
        } else {
          localStorage.setItem(
            CANCELLED_ORDERS_STORAGE_KEY,
            JSON.stringify(nextOrders),
          );
        }
      } catch {}

      return nextOrders;
    });
  };

  const orderAgain = (orderItems) => {
    const nextItems = [...cartItems];

    orderItems.forEach((item) => {
      const existingItem = nextItems.find((cartItem) => cartItem.name === item.name);

      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        nextItems.push({ ...item });
      }
    });

    saveCart(nextItems);
    setCartTotalItems(nextItems);

    try {
      localStorage.setItem(CART_TOTAL_STORAGE_KEY, JSON.stringify(nextItems));
    } catch {}
  };

  const setCartDiscount = (discount) => {
    const safeDiscount = discount >= 0 && discount <= 1 ? discount : 0;

    setCartDiscountState(safeDiscount);

    try {
      localStorage.setItem(CART_DISCOUNT_STORAGE_KEY, String(safeDiscount));
    } catch {}
  };

  const itemCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartTotalItems,
        completedOrders,
        cancelledOrders,
        itemCount,
        cartDiscount,
        setCartDiscount,
        addToCart,
        updateCart,
        removeFromCart,
        clearCart,
        completeOrder,
        cancelOrder,
        clearCancelledOrders,
        deleteCancelledOrder,
        orderAgain,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);

  if (!cart) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return cart;
}
