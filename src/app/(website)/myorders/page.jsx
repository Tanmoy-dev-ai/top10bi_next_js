"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../Context/CardContext";
import AccountSidebar from "../components/AccountSidebar";

const money = (amount) => `$${Number(amount || 0).toFixed(2)}`;

export default function MyOrdersPage() {
  const { completedOrders, cancelOrder, orderAgain } = useCart();
  const router = useRouter();

  return (
    <main className="container flex-1 py-10 sm:py-14 lg:py-20">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-3 font-poppins text-[11px] text-black/50"
      >
        <Link href="/" className="transition hover:text-black">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/myaccount" className="transition hover:text-black">
          My Account
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-black">My Orders</span>
      </nav>

      <div className="mt-10 grid gap-9 lg:mt-14 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
        <AccountSidebar />
        <div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-poppins text-xs text-[#db4444]">Order history</p>
              <h1 className="mt-2 font-poppins text-2xl font-medium tracking-[0.03em] text-black sm:text-3xl">
                My Orders
              </h1>
            </div>
            <Link
              href="/myaccount"
              className="font-poppins text-xs text-[#7d8184] transition hover:text-[#db4444]"
            >
              Back to My Account
            </Link>
          </div>

          {completedOrders.length === 0 ? (
            <section className="mt-8 rounded-[4px] border border-black/15 px-6 py-16 text-center">
              <h2 className="font-poppins text-lg font-medium text-black">
                You have no completed orders yet.
              </h2>
              <p className="mt-2 text-xs text-[#7d8184]">
                Your completed purchases will appear here.
              </p>
              <Link
                href="/Shop"
                className="mt-6 inline-flex rounded-[4px] bg-[#db4444] px-7 py-3 text-xs font-medium text-white transition hover:bg-[#bc3030]"
              >
                Continue Shopping
              </Link>
            </section>
          ) : (
            <div className="mt-8 space-y-6">
              {completedOrders.map((order, orderIndex) => (
                <section
                  key={order.id}
                  className="overflow-hidden rounded-[4px] border border-black/15"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-[#f5f5f5] px-5 py-4 font-poppins text-xs">
                    <div>
                      <h2 className="font-medium text-black">
                        Order #{completedOrders.length - orderIndex}
                      </h2>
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
                        className="grid grid-cols-[3.5rem_minmax(0,1fr)_4rem_5rem] items-center gap-3 px-5 py-4 font-poppins text-xs sm:grid-cols-[5rem_minmax(0,1fr)_6rem_7rem] sm:gap-5"
                      >
                        <div className="grid h-14 w-14 place-items-center rounded bg-[#f5f5f5] p-1 sm:h-16 sm:w-16">
                          <img
                            src={item.image?.src ?? item.image}
                            alt=""
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <span className="min-w-0 truncate font-medium text-black">
                          {item.name}
                        </span>
                        <span className="text-[#7d8184]">Qty: {item.quantity}</span>
                        <span className="text-right font-medium text-black">
                          {money(
                            item.price *
                              item.quantity *
                              (1 - (order.discount || 0)),
                          )}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap justify-end gap-3 border-t border-black/10 px-5 py-4">
                    <button
                      type="button"
                      onClick={() => cancelOrder(order.id)}
                      className="rounded-[4px] border border-[#db4444] px-5 py-2.5 font-poppins text-xs font-medium text-[#db4444] transition hover:bg-[#db4444] hover:text-white"
                    >
                      Cancel Order
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        orderAgain(order.items);
                        router.push("/cart");
                      }}
                      className="rounded-[4px] bg-[#db4444] px-5 py-2.5 font-poppins text-xs font-medium text-white transition hover:bg-[#bc3030]"
                    >
                      Order Again
                    </button>
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
