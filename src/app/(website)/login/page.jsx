import Image from "next/image";
import Link from "next/link";

import loginImage from "@assets/login.jpg";

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-1 items-center px-2 py-8 sm:px-5 sm:py-12 lg:min-h-[620px] lg:px-8 lg:py-16">
      <section className="grid w-full grid-cols-2 items-center gap-3 min-[430px]:gap-5 sm:gap-8 md:gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,.8fr)] lg:gap-20">
        {/* Login Image */}
        <div className="relative aspect-[0.8] w-full overflow-hidden bg-[#d9edf0] sm:aspect-[1.1] md:aspect-[1.15] lg:aspect-[1.5]">
          <Image
            src={loginImage}
            alt="Shopping cart, phone, and shopping bags"
            fill
            priority
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 56vw"
            className="object-cover"
          />
        </div>

        {/* Login Form */}
        <div className="mx-auto w-full max-w-[370px] px-1 sm:px-2 lg:px-0">
          <h1 className="font-inter text-[15px] leading-tight font-medium tracking-normal text-black min-[430px]:text-[19px] sm:text-[23px] md:text-[25px] lg:text-[28px]">
            Log in to Exclusive
          </h1>

          <p className="mt-2 text-[9px] text-black min-[430px]:text-[11px] sm:mt-4 sm:text-xs lg:mt-5 lg:text-sm">
            Enter your details below
          </p>

          <form className="mt-5 space-y-4 sm:mt-7 sm:space-y-5 lg:mt-9 lg:space-y-6">
            {/* Email */}
            <label className="block">
              <span className="sr-only">Email or phone number</span>
              <input
                type="text"
                name="emailOrPhone"
                placeholder="Email or Phone Number"
                className="w-full min-w-0 border-b border-[#7d8184] pb-2 text-[9px] text-black outline-none placeholder:text-[#7d8184] focus:border-black min-[430px]:text-[10px] sm:text-xs lg:text-sm"
                required
              />
            </label>

            {/* Password */}
            <label className="block">
              <span className="sr-only">Password</span>
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full min-w-0 border-b border-[#7d8184] pb-2 text-[9px] text-black outline-none placeholder:text-[#7d8184] focus:border-black min-[430px]:text-[10px] sm:text-xs lg:text-sm"
                required
              />
            </label>

            {/* Login Button and Forget Password */}
            <div className="flex flex-col items-start gap-3 pt-1 min-[430px]:flex-row min-[430px]:flex-wrap min-[430px]:items-center min-[430px]:justify-between sm:gap-3">
              <button
                type="submit"
                className="w-full rounded-[4px] bg-[#db4444] px-3 py-2.5 text-[10px] font-medium text-white transition hover:bg-[#bd3434] min-[430px]:w-auto min-[430px]:px-5 sm:py-3 sm:text-xs lg:px-12 lg:py-4 lg:text-sm"
              >
                Log In
              </button>

              <Link
                href="/login"
                className="whitespace-nowrap text-[9px] text-[#db4444] hover:underline min-[430px]:text-[10px] sm:text-xs lg:text-sm"
              >
                Forget Password?
              </Link>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
