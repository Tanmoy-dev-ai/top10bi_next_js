"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AccountSidebar from "../components/AccountSidebar";

const PAYMENT_KEY = "exclusive-payment";
const emptyPayment = { cardName: "", cardNumber: "", expiry: "" };

export default function PaymentOptionsPage() {
  const [payment, setPayment] = useState(emptyPayment);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(PAYMENT_KEY) || "null");
      if (stored) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPayment({ ...emptyPayment, ...stored });
      }
    } catch {}
  }, []);

  const updateField = (event) => {
    setPayment((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
    setSaved(false);
  };

  const savePayment = (event) => {
    event.preventDefault();
    const { cvv, ...safePayment } = payment;
    localStorage.setItem(PAYMENT_KEY, JSON.stringify(safePayment));
    setSaved(true);
  };

  return (
    <main className="container flex-1 py-10 sm:py-14 lg:py-20">
      <nav aria-label="Breadcrumb" className="flex items-center gap-3 font-poppins text-[11px] text-black/50">
        <Link href="/" className="transition hover:text-black">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/myaccount" className="transition hover:text-black">My Account</Link>
        <span aria-hidden="true">/</span>
        <span className="text-black">My Payment Options</span>
      </nav>
      <div className="mt-10 grid gap-9 lg:mt-14 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
        <AccountSidebar />
        <section className="max-w-3xl rounded-[4px] bg-white px-5 py-7 shadow-[0_1px_12px_rgba(0,0,0,0.08)] sm:px-9 sm:py-8">
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-poppins text-sm font-medium text-[#db4444]">
            My Payment Options
          </h1>
          <span className="text-[10px] text-[#7d8184]">Demo checkout wallet</span>
        </div>
        <form onSubmit={savePayment} className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Name on Card" name="cardName" value={payment.cardName} onChange={updateField} required className="sm:col-span-2" />
          <Field label="Card Number" name="cardNumber" value={payment.cardNumber} onChange={updateField} inputMode="numeric" required className="sm:col-span-2" />
          <Field label="Expiry Date" name="expiry" value={payment.expiry} onChange={updateField} placeholder="MM/YY" required />
          <Field label="CVV" name="cvv" value={payment.cvv || ""} onChange={updateField} inputMode="numeric" required />
          <div className="flex items-center justify-end gap-4 sm:col-span-2">
            {saved && <span className="text-xs text-green-700">Payment option saved.</span>}
            <button
              type="submit"
              className="rounded-[4px] bg-[#db4444] px-8 py-3 text-xs font-medium text-white transition hover:bg-[#bc3030]"
            >
              Save Payment Option
            </button>
          </div>
        </form>
        </section>
      </div>
    </main>
  );
}

function Field({ label, className = "", ...props }) {
  return (
    <label className={`block font-poppins text-xs text-black ${className}`}>
      <span className="mb-2 block font-medium">{label}</span>
      <input
        {...props}
        className="h-10 w-full rounded-[3px] bg-[#f5f5f5] px-3 text-xs text-black outline-none transition focus:ring-1 focus:ring-[#db4444]"
      />
    </label>
  );
}
