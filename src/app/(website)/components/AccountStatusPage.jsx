import Link from "next/link";
import AccountSidebar from "./AccountSidebar";

export default function AccountStatusPage({ title, eyebrow, description }) {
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
        <span className="text-black">{title}</span>
      </nav>

      <div className="mt-10 grid gap-9 lg:mt-14 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
        <AccountSidebar />
        <section className="rounded-[4px] border border-black/15 px-6 py-16 text-center">
          <p className="font-poppins text-xs text-[#db4444]">{eyebrow}</p>
          <h1 className="mt-2 font-poppins text-2xl font-medium tracking-[0.03em] text-black sm:text-3xl">
            {title}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-[#7d8184]">
            {description}
          </p>
          <Link
            href="/myorders"
            className="mt-7 inline-flex rounded-[4px] bg-[#db4444] px-7 py-3 text-xs font-medium text-white transition hover:bg-[#bc3030]"
          >
            View My Orders
          </Link>
        </section>
      </div>
    </main>
  );
}
