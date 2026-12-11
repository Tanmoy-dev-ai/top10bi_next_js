"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../Context/CardContext";

const BILLING_STORAGE_KEY = "exclusive-billing-details";
const emptyBillingDetails = {
  firstName: "",
  companyName: "",
  streetAddress: "",
  apartment: "",
  townCity: "",
  phoneNumber: "",
  emailAddress: "",
};
const money = (amount) => `$${amount.toFixed(2)}`;

const getSavedBillingDetails = () => {
  try {
    return {
      ...emptyBillingDetails,
      ...JSON.parse(window.localStorage.getItem(BILLING_STORAGE_KEY) || "{}"),
    };
  } catch {
    return emptyBillingDetails;
  }
};

const Checkout = () => {
  const { cartItems, cartDiscount, completeOrder } = useCart();
  const router = useRouter();
  const [billingDetails, setBillingDetails] = React.useState(
    getSavedBillingDetails,
  );
  const [saveInformation, setSaveInformation] = React.useState(() =>
    Object.values(getSavedBillingDetails()).some(Boolean),
  );
  const [paymentMethod, setPaymentMethod] = React.useState("bank");
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const total = subtotal * (1 - cartDiscount);

  const updateField = (event) =>
    setBillingDetails((details) => ({
      ...details,
      [event.target.name]: event.target.value,
    }));

  const placeOrder = (event) => {
    event.preventDefault();
    if (saveInformation) {
      try {
        window.localStorage.setItem(
          BILLING_STORAGE_KEY,
          JSON.stringify(billingDetails),
        );
      } catch {
        // The order can still be submitted if local storage is unavailable.
      }
    }

    completeOrder({
      items: cartItems,
      discount: cartDiscount,
      total,
      billingDetails,
      paymentMethod,
    });
    router.push("/order-is-confirmed");
  };

  if (cartItems.length === 0) {
    return (
      <main className="container py-20 text-center">
        <h1 className="font-poppins text-2xl font-semibold">
          Your cart is empty
        </h1>
        <Link
          href="/"
          className="mt-7 inline-flex rounded-[4px] bg-[#db4444] px-7 py-3 text-xs font-medium text-white"
        >
          Return To Shop
        </Link>
      </main>
    );
  }

  const fields = [
    ["firstName", "First Name", true],
    ["companyName", "Company Name", false],
    ["streetAddress", "Street Address", true],
    ["apartment", "Apartment, floor, etc. (optional)", false],
    ["townCity", "Town/City", true],
    ["phoneNumber", "Phone Number", true],
    ["emailAddress", "Email Address", true, "email"],
  ];

  return (
    <main className="container py-10 sm:py-16 lg:pb-24">
      <nav aria-label="Breadcrumb" className="text-xs text-[#7d8184]">
        <Link href="/" className="transition hover:text-[#db4444]">
          Account
        </Link>
        <span className="mx-3">/</span>
        <span>My Account</span>
        <span className="mx-3">/</span>
        <span>Product</span>
        <span className="mx-3">/</span>
        <Link href="/cart" className="hover:text-[#db4444]">
          View Cart
        </Link>
        <span className="mx-3">/</span>
        <span className="text-black">Checkout</span>
      </nav>
      <form
        onSubmit={placeOrder}
        className="mt-12 grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-24"
      >
        <section className="max-w-[470px]">
          <h1 className="font-poppins text-[28px] font-medium tracking-[0.04em] text-black sm:text-[32px]">
            Billing Details
          </h1>
          <div className="mt-8 space-y-5.5">
            {fields.map(([name, label, required, type = "text"]) => (
              <label key={name} className="block text-xs text-[#7d8184]">
                {label}
                {required && <span className="text-[#db4444]">*</span>}
                <input
                  name={name}
                  type={type}
                  required={required}
                  value={billingDetails[name]}
                  onChange={updateField}
                  className="mt-2 block h-12 w-full rounded-[4px] bg-[#f5f5f5] px-4 text-xs text-black outline-none transition focus:ring-1 focus:ring-[#db4444]"
                />
              </label>
            ))}
          </div>
          <label className="mt-5 flex cursor-pointer items-center gap-3 text-xs text-black">
            <input
              type="checkbox"
              checked={saveInformation}
              onChange={(event) => setSaveInformation(event.target.checked)}
              className="h-4 w-4 accent-[#db4444]"
            />
            Save this information for faster check-out next time
          </label>
        </section>
        <section className="self-start pt-1 lg:pt-10">
          <div className="space-y-5 text-xs text-black">
            {cartItems.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-5"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <img
                    src={item.image.src ?? item.image}
                    alt=""
                    className="h-11 w-11 object-contain"
                  />
                  <span className="truncate">
                    {item.name}{" "}
                    <span className="text-[#7d8184]">× {item.quantity}</span>
                  </span>
                </div>
                <span>
                  {money(item.price * item.quantity * (1 - cartDiscount))}
                </span>
              </div>
            ))}
            <div className="flex justify-between border-b border-[#b3b3b3] pb-3 pt-1">
              <span>Subtotal:</span>
              <span>{money(total)}</span>
            </div>
            <div className="flex justify-between border-b border-[#b3b3b3] pb-3">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>Total:</span>
              <span>{money(total)}</span>
            </div>
          </div>
          <fieldset className="mt-7 space-y-4 text-xs">
            <legend className="sr-only">Payment method</legend>
            <label className="flex cursor-pointer items-center justify-between gap-4">
              <span className="flex items-center gap-3">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="bank"
                  checked={paymentMethod === "bank"}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                  className="h-4 w-4 appearance-none rounded-full border border-black checked:border-[5px] checked:border-black"
                />
                Bank
              </span>
              <span
                className="flex items-center gap-1"
                aria-label="Accepted cards"
              >
                <span className="rounded bg-[#1434cb] px-1 py-0.5 text-[7px] font-bold italic text-white">
                  VISA
                </span>
                <span className="rounded bg-[#eb001b] px-1 py-0.5 text-[7px] font-bold text-white">
                  MC
                </span>
                <span className="rounded bg-[#1473e6] px-1 py-0.5 text-[7px] font-bold text-white">
                  AMEX
                </span>
                <span className="rounded bg-[#f3b300] px-1 py-0.5 text-[7px] font-bold text-white">
                  BK
                </span>
              </span>
            </label>
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="radio"
                name="paymentMethod"
                value="cash"
                checked={paymentMethod === "cash"}
                onChange={(event) => setPaymentMethod(event.target.value)}
                className="h-4 w-4 appearance-none rounded-full border border-black checked:border-[5px] checked:border-black"
              />
              Cash on delivery
            </label>
          </fieldset>
          <button
            type="submit"
            className="mt-8 min-w-34 rounded-[4px] bg-[#db4444] px-9 py-3.5 text-xs font-medium text-white transition hover:bg-[#bc3030] focus:outline-none focus:ring-2 focus:ring-[#db4444] focus:ring-offset-2"
          >
            Place Order
          </button>
        </section>
      </form>
    </main>
  );
};

export default Checkout;
