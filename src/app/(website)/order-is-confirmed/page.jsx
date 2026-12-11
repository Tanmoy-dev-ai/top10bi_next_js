"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "../Context/CardContext";

const money = (amount) => `$${Number(amount || 0).toFixed(2)}`;

export default function OrderIsConfirmedPage() {
  const { completedOrders } = useCart();
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    let nextOrder = completedOrders[0] || null;

    try {
      const savedOrder = window.localStorage.getItem("exclusive-last-order");

      if (savedOrder) {
        nextOrder = JSON.parse(savedOrder);
      }
    } catch {
      nextOrder = completedOrders[0] || null;
    }

    // The browser storage lookup synchronizes the confirmation view after navigation.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConfirmedOrder(nextOrder);
  }, [completedOrders]);

  const order = confirmedOrder || completedOrders[0];

  if (!order) {
    return (
      <main className="container flex-1 py-20 text-center sm:py-28">
        <h1 className="font-poppins text-2xl font-semibold text-black">
          No recent order found
        </h1>
        <p className="mt-3 text-xs text-[#7d8184]">
          Place an order to see its confirmation details here.
        </p>
        <Link
          href="/Shop"
          className="mt-7 inline-flex rounded-[4px] bg-[#db4444] px-7 py-3 text-xs font-medium text-white transition hover:bg-[#bc3030]"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="container flex-1 py-10 sm:py-16 lg:py-20">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-3 font-poppins text-[11px] text-black/50"
      >
        <Link href="/" className="transition hover:text-black">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-black">Order Confirmed</span>
      </nav>

      <section className="mx-auto mt-10 max-w-3xl text-center sm:mt-16">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#db4444] text-4xl text-white">
          ✓
        </div>
        <p className="mt-7 font-poppins text-xs font-medium uppercase tracking-[0.18em] text-[#db4444]">
          Thank you for your purchase
        </p>
        <h1 className="mt-3 font-poppins text-3xl font-semibold text-black sm:text-4xl">
          Your order is confirmed!
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-[#7d8184]">
          We&apos;ve received your order and will send the next update to your
          email address. Your order is now available in My Orders.
        </p>

        <div className="mt-10 overflow-hidden rounded-[4px] border border-black/15 text-left">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-[#f5f5f5] px-5 py-4 font-poppins text-xs">
            <div>
              <h2 className="font-medium text-black">Order confirmed</h2>
              <p className="mt-1 text-[#7d8184]">
                {new Date(order.placedAt).toLocaleDateString()}
              </p>
            </div>
            <p className="font-medium text-black">
              Total: {money(order.total)}
            </p>
          </div>

          <div className="divide-y divide-black/10">
            {order.items.map((item) => (
              <div
                key={`${order.id}-${item.name}`}
                className="flex items-center justify-between gap-4 px-5 py-4 font-poppins text-xs"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded bg-[#f5f5f5] p-1">
                    <img
                      src={item.image?.src ?? item.image}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="min-w-0 truncate font-medium text-black">
                    {item.name}
                  </span>
                </div>
                <span className="shrink-0 text-[#7d8184]">
                  Qty: {item.quantity}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/myorders"
            className="rounded-[4px] bg-[#db4444] px-7 py-3 text-xs font-medium text-white transition hover:bg-[#bc3030]"
          >
            Continue to My Orders
          </Link>
          <Link
            href="/Shop"
            className="rounded-[4px] border border-black px-7 py-3 text-xs font-medium text-black transition hover:border-[#db4444] hover:text-[#db4444]"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}
