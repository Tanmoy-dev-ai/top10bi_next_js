"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AccountSidebar from "../components/AccountSidebar";

const ADDRESS_KEY = "exclusive-address";
const emptyAddress = {
  firstName: "",
  lastName: "",
  street: "",
  apartment: "",
  townCity: "",
  phone: "",
};

export default function AddressBookPage() {
  const [address, setAddress] = useState(emptyAddress);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(ADDRESS_KEY) || "null");
      if (stored) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setAddress({ ...emptyAddress, ...stored });
      }
    } catch {}
  }, []);

  const updateField = (event) => {
    setAddress((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
    setSaved(false);
  };

  const saveAddress = (event) => {
    event.preventDefault();
    localStorage.setItem(ADDRESS_KEY, JSON.stringify(address));
    setSaved(true);
  };

  return (
    <main className="container flex-1 py-10 sm:py-14 lg:py-20">
      <Breadcrumb title="Address Book" />
      <div className="mt-10 grid gap-9 lg:mt-14 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
        <AccountSidebar />
        <section className="max-w-3xl rounded-[4px] bg-white px-5 py-7 shadow-[0_1px_12px_rgba(0,0,0,0.08)] sm:px-9 sm:py-8">
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-poppins text-sm font-medium text-[#db4444]">
            Address Book
          </h1>
          <Link
            href="/myaccount"
            className="text-xs text-[#7d8184] transition hover:text-[#db4444]"
          >
            My Account
          </Link>
        </div>
        <form onSubmit={saveAddress} className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="First Name" name="firstName" value={address.firstName} onChange={updateField} required />
          <Field label="Last Name" name="lastName" value={address.lastName} onChange={updateField} required />
          <Field label="Street Address" name="street" value={address.street} onChange={updateField} required className="sm:col-span-2" />
          <Field label="Apartment, floor, etc. (optional)" name="apartment" value={address.apartment} onChange={updateField} className="sm:col-span-2" />
          <Field label="Town/City" name="townCity" value={address.townCity} onChange={updateField} required />
          <Field label="Phone Number" name="phone" value={address.phone} onChange={updateField} required />
          <div className="flex items-center justify-end gap-4 sm:col-span-2">
            {saved && <span className="text-xs text-green-700">Address saved.</span>}
            <button
              type="submit"
              className="rounded-[4px] bg-[#db4444] px-8 py-3 text-xs font-medium text-white transition hover:bg-[#bc3030]"
            >
              Save Address
            </button>
          </div>
        </form>
        </section>
      </div>
    </main>
  );
}

function Breadcrumb({ title }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-3 font-poppins text-[11px] text-black/50">
      <Link href="/" className="transition hover:text-black">Home</Link>
      <span aria-hidden="true">/</span>
      <Link href="/myaccount" className="transition hover:text-black">My Account</Link>
      <span aria-hidden="true">/</span>
      <span className="text-black">{title}</span>
    </nav>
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
