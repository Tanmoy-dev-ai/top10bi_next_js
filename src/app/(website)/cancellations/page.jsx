"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import AccountSidebar from "../components/AccountSidebar";
import { useCart } from "../Context/CardContext";

const money = (amount) => `$${Number(amount || 0).toFixed(2)}`;

export default function CancellationsPage() {
  const {
    cancelledOrders,
    clearCancelledOrders,
    deleteCancelledOrder,
    orderAgain,
  } = useCart();
  const router = useRouter();

  return (
    <main className="container flex-1 py-10 sm:py-14 lg:py-20">
      <nav aria-label="Breadcrumb" className="flex items-center gap-3 font-poppins text-[11px] text-black/50">
        <Link href="/" className="transition hover:text-black">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/myaccount" className="transition hover:text-black">My Account</Link>
        <span aria-hidden="true">/</span>
        <span className="text-black">My Cancellations</span>
      </nav>

      <div className="mt-10 grid gap-9 lg:mt-14 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
        <AccountSidebar />
        <section>
          <p className="font-poppins text-xs text-[#db4444]">Cancellations</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-poppins text-2xl font-medium text-black sm:text-3xl">
              My Cancellations
            </h1>
            <button
              type="button"
              onClick={clearCancelledOrders}
              disabled={cancelledOrders.length === 0}
              className="rounded-[4px] border border-[#db4444] px-4 py-2 font-poppins text-xs font-medium text-[#db4444] transition hover:bg-[#db4444] hover:text-white disabled:cursor-not-allowed disabled:border-black/20 disabled:text-black/35 disabled:hover:bg-transparent disabled:hover:text-black/35"
            >
              Delete All
            </button>
          </div>

          {cancelledOrders.length === 0 ? (
            <div className="mt-8 rounded-[4px] border border-black/15 px-6 py-16 text-center">
              <h2 className="font-poppins text-lg font-medium text-black">
                No cancelled orders yet.
              </h2>
              <p className="mt-2 text-xs text-[#7d8184]">
                Orders you cancel will appear here.
              </p>
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              {cancelledOrders.map((order, orderIndex) => (
                <section
                  key={`${order.id ?? "cancelled"}-${order.cancelledAt ?? orderIndex}`}
                  className="overflow-hidden rounded-[4px] border border-black/15"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-[#f5f5f5] px-5 py-4 font-poppins text-xs">
                    <div>
                      <h2 className="font-medium text-black">Cancelled Order</h2>
                      <p className="mt-1 text-[#7d8184]">
                        {new Date(order.cancelledAt).toLocaleDateString()}
                      </p>
                    </div>
                    <p className="font-medium text-[#db4444]">Cancelled · {money(order.total)}</p>
                  </div>
                  <div className="divide-y divide-black/10">
                    {order.items.map((item) => (
                      <div key={`${order.id}-${item.name}`} className="flex items-center gap-4 px-5 py-4 font-poppins text-xs">
                        <div className="grid h-14 w-14 shrink-0 place-items-center rounded bg-[#f5f5f5] p-1">
                          <img src={item.image?.src ?? item.image} alt="" className="h-full w-full object-contain" />
                        </div>
                        <span className="min-w-0 flex-1 truncate font-medium text-black">{item.name}</span>
                        <span className="text-[#7d8184]">Qty: {item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap justify-end gap-3 border-t border-black/10 px-5 py-4">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        deleteCancelledOrder(
                          order.id,
                          order.cancelledAt,
                          orderIndex,
                        );
                      }}
                      className="rounded-[4px] border border-[#db4444] px-5 py-2.5 font-poppins text-xs font-medium text-[#db4444] transition hover:bg-[#db4444] hover:text-white"
                    >
                      Delete Order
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
        </section>
      </div>
    </main>
  );
}
