"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "My Profile", href: "/myaccount" },
  { label: "Address Book", href: "/address-book" },
  { label: "My Payment Options", href: "/payment-options" },
  { label: "My Order", href: "/myorders" },
  { label: "My Returns", href: "/returns" },
  { label: "My Cancellations", href: "/cancellations" },
  { label: "My Wishlist", href: "/Wishlist" },
];

export default function AccountSidebar() {
  const pathname = usePathname();

  return (
    <aside className="font-poppins text-xs text-black" aria-label="Account menu">
      <h2 className="text-xs font-medium text-black">Manage My Account</h2>
      <nav className="mt-2 space-y-1" aria-label="Account sections">
        {links.map(({ label, href }) => {
          const isActive = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`block rounded-[3px] px-3 py-1.5 text-left transition-colors duration-200 lg:w-full ${
                isActive
                  ? "bg-black text-white"
                  : "text-[#7d8184] hover:bg-black hover:text-white"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
