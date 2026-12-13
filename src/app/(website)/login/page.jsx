import Image from "next/image";
import Link from "next/link";

import loginImage from "@assets/login.jpg";

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-1 items-center px-4 py-10 sm:px-6 md:py-12 lg:px-8 lg:min-h-[620px] lg:py-16">
      <section className="grid w-full items-center gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(280px,.9fr)] md:gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,.8fr)] lg:gap-20">
        <div className="relative mx-auto aspect-[1.35] w-full max-w-[805px] overflow-hidden bg-[#d9edf0] md:aspect-[1.25] lg:mx-0 lg:aspect-[1.5]">
          <Image
            src={loginImage}
            alt="Shopping cart, phone, and shopping bags"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 56vw"
            className="object-cover"
          />
        </div>
        <div className="mx-auto w-full max-w-[370px] px-5 sm:px-0 lg:mx-0">
          <h1 className="font-inter text-[28px] leading-tight font-medium tracking-[0.04em] text-black">
            Log in to Exclusive
          </h1>
          <p className="mt-5 text-sm text-black">Enter your details below</p>
          <form className="mt-9 space-y-6">
            <label className="block">
              <span className="sr-only">Email or phone number</span>
              <input
                type="text"
                name="emailOrPhone"
                placeholder="Email or Phone Number"
                className="w-full border-b border-[#7d8184] pb-2 text-sm text-black outline-none placeholder:text-[#7d8184] focus:border-black"
                required
              />
            </label>
            <label className="block">
              <span className="sr-only">Password</span>
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full border-b border-[#7d8184] pb-2 text-sm text-black outline-none placeholder:text-[#7d8184] focus:border-black"
                required
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="rounded-[4px] bg-[#db4444] px-12 py-4 text-sm font-medium text-white transition hover:bg-[#bd3434]"
              >
                Log In
              </button>
              <Link href="/login" className="text-sm text-[#db4444] hover:underline">
                Forget Password?
              </Link>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
