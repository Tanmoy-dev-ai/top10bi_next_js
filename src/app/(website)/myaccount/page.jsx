"use client";

import { useState } from "react";
import Link from "next/link";

const accountLinks = ["My Profile"];

export default function MyAccountPage() {
  const [activeItem, setActiveItem] = useState("My Profile");

  return (
    <main className="container flex-1 py-10 sm:py-14 lg:py-20">
      <div className="flex items-center justify-between gap-4 font-poppins text-[11px]">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-3 text-black/50"
        >
          <Link href="/" className="transition hover:text-black">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-black">My Account</span>
        </nav>
        <p className="hidden text-black sm:block">
          Welcome! <span className="text-[#db4444]">Guest</span>
        </p>
      </div>

      <div className="mt-10 grid gap-9 lg:mt-14 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
        <aside
          className="font-poppins text-xs text-black"
          aria-label="Account menu"
        >
          <h1 className="text-xs font-medium text-black">Manage My Account</h1>
          <div className="mt-2 flex flex-wrap gap-1 lg:block lg:space-y-1">
            {accountLinks.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setActiveItem(item)}
                className={`rounded-[3px] px-3 py-1.5 text-left transition-colors duration-200 lg:block lg:w-full ${
                  activeItem === item
                    ? "bg-black text-white"
                    : "text-[#7d8184] hover:bg-black hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
            <Link
              href="/address-book"
              className="block rounded-[3px] px-3 py-1.5 text-left text-[#7d8184] transition-colors duration-200 hover:bg-black hover:text-white lg:w-full"
            >
              Address Book
            </Link>
            <Link
              href="/payment-options"
              className="block rounded-[3px] px-3 py-1.5 text-left text-[#7d8184] transition-colors duration-200 hover:bg-black hover:text-white lg:w-full"
            >
              My Payment Options
            </Link>
          </div>

          <h2 className="mt-5 text-xs font-medium text-black">My Orders</h2>
          <div className="mt-2 flex flex-wrap gap-1 lg:block lg:space-y-1">
            <Link
              href="/myorders"
              className="block rounded-[3px] px-3 py-1.5 text-left text-[#8D8184] transition-colors duration-200 hover:bg-black hover:text-white lg:w-full"
            >
              My Order
            </Link>
            <Link
              href="/returns"
              className="block rounded-[3px] px-3 py-1.5 text-left text-[#7d8184] transition-colors duration-200 hover:bg-black hover:text-white lg:w-full"
            >
              My Returns
            </Link>
            <Link
              href="/cancellations"
              className="block rounded-[3px] px-3 py-1.5 text-left text-[#7d8184] transition-colors duration-200 hover:bg-black hover:text-white lg:w-full"
            >
              My Cancellations
            </Link>
          </div>

          <Link
            href="/Wishlist"
            className="mt-5 block rounded-[3px] px-3 py-1.5 text-left text-xs font-medium text-black transition-colors duration-200 hover:bg-black hover:text-white lg:w-full"
          >
            My Wishlist
          </Link>
        </aside>

        <section className="rounded-[4px] bg-white px-5 py-7 shadow-[0_1px_12px_rgba(0,0,0,0.08)] sm:px-9 sm:py-8 lg:px-14 lg:py-7">
          <h2 className="font-poppins text-sm font-medium text-[#db4444]">
            Edit Your Profile
          </h2>

          <form className="mt-4" onSubmit={(event) => event.preventDefault()}>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-4">
              <Field label="First Name" name="firstName" />
              <Field label="Last Name" name="lastName" />
              <Field label="Email" name="email" type="email" />
              <Field label="Address" name="address" />
            </div>

            <fieldset className="mt-4">
              <legend className="font-poppins text-xs font-medium text-black">
                Password Changes
              </legend>
              <div className="mt-2 space-y-3">
                <Field
                  name="currentPassword"
                  placeholder="Current Password"
                  type="password"
                />
                <Field
                  name="newPassword"
                  placeholder="New Password"
                  type="password"
                />
                <Field
                  name="confirmPassword"
                  placeholder="Confirm New Password"
                  type="password"
                />
              </div>
            </fieldset>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-5">
              <button
                type="reset"
                className="px-4 py-3 text-xs text-black transition hover:text-[#db4444]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-[4px] bg-[#db4444] px-8 py-3 text-xs font-medium text-white transition hover:bg-[#bd3030]"
              >
                Save Changes
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

function Field({ label, name, type = "text", placeholder }) {
  return (
    <label className="block font-poppins text-xs text-black">
      {label && <span className="mb-2 block font-medium">{label}</span>}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="h-10 w-full rounded-[3px] bg-[#f5f5f5] px-3 text-xs text-black outline-none transition focus:ring-1 focus:ring-[#db4444] placeholder:text-[#7d8184]"
      />
    </label>
  );
}
