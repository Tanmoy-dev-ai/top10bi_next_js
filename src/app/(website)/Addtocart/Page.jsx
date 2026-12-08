"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "../Context/CardContext";

const money = (amount) => `$${amount.toFixed(2)}`;

const Addtocart = () => {
  const {
    cartItems,
    cartTotalItems,
    cartDiscount,
    setCartDiscount,
    updateCart,
    removeFromCart,
  } = useCart();

  // Draft states
  const [draftItems, setDraftItems] = React.useState(cartItems);
  const [draftDiscount, setDraftDiscount] = React.useState(cartDiscount);

  const [couponCode, setCouponCode] = React.useState("");
  const [couponMessage, setCouponMessage] = React.useState("");

  // Sync when cart changes outside this component
  React.useEffect(() => {
    // The draft must follow cart updates made by the shared client provider.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDraftItems(cartItems);
  }, [cartItems]);

  // The total changes only when Update Cart saves a new cart snapshot.
  const productSubtotal = cartTotalItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const total = productSubtotal * (1 - cartDiscount);

  // Draft total preview
  const draftSubtotal = draftItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const draftTotal = draftSubtotal * (1 - draftDiscount);

  // Change quantity locally
  const changeQuantity = (name, quantity) => {
    setDraftItems((previousItems) =>
      previousItems.map((item) =>
        item.name === name
          ? {
              ...item,
              quantity: Math.max(1, quantity || 1),
            }
          : item,
      ),
    );
  };

  // Remove product locally
  const handleRemove = (name) => {
    setDraftItems((previousItems) =>
      previousItems.filter((item) => item.name !== name),
    );
    // Keep the navbar cart badge in sync with removals on this page.
    removeFromCart(name);
  };

  // Apply coupon to draft only
  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();

    if (["SAVE10", "10OFF"].includes(code)) {
      setDraftDiscount(0.1);
      setCouponMessage("10% discount applied. Click Update Cart to confirm.");
    } else {
      setDraftDiscount(0);
      setCouponMessage("Invalid coupon. Use SAVE10 or 10OFF.");
    }
  };

  // Update cart manually
  const finalizeCart = () => {
    updateCart(draftItems);
    setCartDiscount(draftDiscount);

    setCouponMessage("Cart successfully updated!");
  };

  return (
    <main className="container py-10 sm:py-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[#7d8184]">
        <Link href="/" className="transition hover:text-[#db4444]">
          Home
        </Link>

        <span className="mx-3">/</span>

        <span className="text-black">Cart</span>
      </nav>

      {draftItems.length === 0 ? (
        <section className="py-20 text-center">
          <h1 className="font-poppins text-2xl font-semibold text-black">
            Your cart is empty
          </h1>

          <p className="mt-3 text-xs text-[#7d8184]">
            Add a product from the home page to see it here.
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex rounded-[4px] bg-[#db4444] px-7 py-3 text-xs font-medium text-white"
          >
            Return To Shop
          </Link>
        </section>
      ) : (
        <>
          {/* Product Table */}
          <div className="mt-10 overflow-x-auto">
            <div className="min-w-175">
              <div className="grid grid-cols-[2.2fr_1fr_1fr_1fr] items-center rounded-[4px] bg-white px-6 py-5 text-xs font-medium shadow-sm">
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span className="text-right">Subtotal</span>
              </div>

              <div className="mt-5 space-y-5">
                {draftItems.map((item) => {
                  const discountedPrice = item.price * (1 - draftDiscount);

                  return (
                    <div
                      key={item.name}
                      className="grid grid-cols-[2.2fr_1fr_1fr_1fr] items-center rounded-[4px] bg-white px-6 py-4 text-xs shadow-sm"
                    >
                      {/* Product */}
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => handleRemove(item.name)}
                          aria-label={`Remove ${item.name}`}
                          className="-mr-2 grid h-4 w-4 place-items-center rounded-full bg-[#db4444] text-[11px] text-white"
                        >
                          ×
                        </button>

                        <img
                          src={item.image.src ?? item.image}
                          alt={item.name}
                          className="h-12 w-12 object-contain"
                        />

                        <span>{item.name}</span>
                      </div>

                      {/* Price */}
                      <span>
                        {draftDiscount > 0 && (
                          <span className="mr-2 text-[#7d8184] line-through">
                            {money(item.price)}
                          </span>
                        )}

                        {money(discountedPrice)}
                      </span>

                      {/* Quantity */}
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(event) =>
                          changeQuantity(item.name, Number(event.target.value))
                        }
                        className="h-9 w-16 rounded-[4px] border border-[#999] px-2 text-xs outline-none focus:border-[#db4444]"
                        aria-label={`Quantity for ${item.name}`}
                      />

                      {/* Subtotal */}
                      <span className="text-right">
                        {money(discountedPrice * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Cart Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="rounded-[4px] border border-[#777] px-7 py-3 text-xs font-medium transition hover:border-[#db4444] hover:text-[#db4444]"
            >
              Return To Shop
            </Link>

            <button
              type="button"
              onClick={finalizeCart}
              className="rounded-[4px] border border-[#db4444] bg-white px-7 py-3 text-xs font-medium text-black transition hover:bg-[#db4444] hover:text-white"
            >
              Update Cart
            </button>
          </div>

          {/* Coupon & Cart Total */}
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_275px] lg:items-start">
            {/* Coupon */}
            <div>
              <div className="flex flex-wrap gap-3">
                <input
                  value={couponCode}
                  onChange={(event) => setCouponCode(event.target.value)}
                  onKeyDown={(event) => event.key === "Enter" && applyCoupon()}
                  placeholder="Coupon Code"
                  className="h-11 w-55 rounded-[4px] border border-[#777] px-4 text-xs outline-none focus:border-[#db4444]"
                />

                <button
                  type="button"
                  onClick={applyCoupon}
                  className="rounded-[4px] bg-[#db4444] px-8 py-3 text-xs font-medium text-white transition hover:bg-[#bc3030]"
                >
                  Apply Coupon
                </button>
              </div>

              {couponMessage && (
                <p
                  className={`mt-3 text-xs ${
                    draftDiscount > 0 ? "text-green-700" : "text-[#db4444]"
                  }`}
                >
                  {couponMessage}
                </p>
              )}
            </div>

            {/* Cart Total */}
            <section className="rounded-[4px] border border-black p-5 sm:p-6">
              <h2 className="font-poppins text-base font-medium text-black">
                Cart Total
              </h2>

              <div className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between border-b border-[#b3b3b3] pb-3">
                  <span>Subtotal:</span>
                  <span>{money(total)}</span>
                </div>

                <div className="flex justify-between border-b border-[#b3b3b3] pb-3">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>

                <div className="flex justify-between">
                  <span>Total:</span>
                  <span>{money(total)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mx-auto mt-5 flex w-full max-w-51 items-center justify-center rounded-[4px] bg-[#db4444] py-3 text-xs font-medium text-white transition hover:bg-[#bc3030]"
              >
                Proceed to checkout
              </Link>
            </section>
          </div>
        </>
      )}
    </main>
  );
};

export default Addtocart;
