import Image from "next/image";
import Link from "next/link";

import loginImage from "@assets/login.jpg";

export default function SignupPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-1 items-center px-2 py-8 sm:px-5 md:px-6 lg:min-h-[620px] lg:px-8 lg:py-16">
      <section className="grid w-full grid-cols-[0.8fr_1.2fr] items-center gap-3 sm:grid-cols-[1fr_1fr] sm:gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        {/* Left Side Image */}
        <div className="relative aspect-[0.72] w-full overflow-hidden bg-[#d9edf0] sm:aspect-[1.05] md:aspect-[1.1] lg:aspect-[1.5]">
          <Image
            src={loginImage}
            alt="Shopping cart, phone, and shopping bags"
            fill
            priority
            sizes="(max-width: 640px) 40vw, (max-width: 1024px) 50vw, 56vw"
            className="object-cover"
          />
        </div>

        {/* Right Side Signup Form */}
        <div className="mx-auto w-full min-w-0 max-w-[370px]">
          <h1 className="font-inter text-[16px] leading-tight font-medium tracking-normal text-black sm:text-[23px] md:text-[25px] lg:text-[28px]">
            Create an account
          </h1>

          <p className="mt-2 text-[10px] text-black sm:mt-4 sm:text-xs md:text-sm">
            Enter your details below
          </p>

          <form className="mt-5 space-y-4 sm:mt-7 sm:space-y-5 lg:mt-9 lg:space-y-6">
            {/* Name */}
            <label className="block">
              <span className="sr-only">Name</span>

              <input
                type="text"
                name="name"
                placeholder="Name"
                className="w-full min-w-0 border-b border-[#7d8184] bg-transparent pb-2 text-[10px] text-black outline-none placeholder:text-[#7d8184] focus:border-black sm:text-xs md:text-sm"
                required
              />
            </label>

            {/* Email */}
            <label className="block">
              <span className="sr-only">Email or phone number</span>

              <input
                type="text"
                name="emailOrPhone"
                placeholder="Email or Phone"
                className="w-full min-w-0 border-b border-[#7d8184] bg-transparent pb-2 text-[10px] text-black outline-none placeholder:text-[#7d8184] focus:border-black sm:text-xs md:text-sm"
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
                className="w-full min-w-0 border-b border-[#7d8184] bg-transparent pb-2 text-[10px] text-black outline-none placeholder:text-[#7d8184] focus:border-black sm:text-xs md:text-sm"
                required
              />
            </label>

            {/* Create Account Button */}
            <button
              type="submit"
              className="w-full rounded-[4px] bg-[#db4444] py-2.5 text-[10px] font-medium text-white transition hover:bg-[#bd3434] sm:py-3 sm:text-xs md:py-3.5 md:text-sm lg:py-4"
            >
              Create Account
            </button>

            {/* Google Signup */}
            <button
              type="button"
              className="flex w-full items-center justify-center gap-1.5 rounded-[4px] border border-[#7d8184] py-2.5 text-[9px] text-black transition hover:bg-[#f5f5f5] sm:gap-3 sm:py-3 sm:text-xs md:py-3.5 md:text-sm lg:py-4"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4 md:h-5 md:w-5"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M21.35 12.23c0-.71-.06-1.22-.2-1.75H12v3.31h5.37c-.11.82-.71 2.05-2.05 2.88l-.02.11 2.98 2.31.21.02c1.94-1.79 3.06-4.43 3.06-7.58Z"
                />
                <path
                  fill="#34A853"
                  d="M12 21.75c2.63 0 4.84-.87 6.46-2.37l-3.08-2.39c-.82.57-1.92.97-3.38.97a5.86 5.86 0 0 1-5.53-4.04l-.1.01-3.1 2.4-.03.1A9.76 9.76 0 0 0 12 21.75Z"
                />
                <path
                  fill="#FBBC05"
                  d="M6.47 13.92A5.95 5.95 0 0 1 6.16 12c0-.67.12-1.32.3-1.92v-.12l-3.14-2.44-.1.05A9.73 9.73 0 0 0 2.25 12c0 1.61.39 3.14.97 4.43l3.25-2.51Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 6.04c1.84 0 3.08.8 3.79 1.46l2.77-2.7C16.83 3.19 14.63 2.25 12 2.25a9.76 9.76 0 0 0-8.78 5.32l3.24 2.5A5.87 5.87 0 0 1 12 6.04Z"
                />
              </svg>

              <span className="whitespace-nowrap">Sign up with Google</span>
            </button>
          </form>

          {/* Login Link */}
          <p className="mt-5 text-center text-[9px] text-[#7d8184] sm:mt-6 sm:text-xs md:text-sm lg:mt-8">
            Already have account?
            <Link
              href="/login"
              className="ml-1 border-b border-[#7d8184] pb-1 text-black hover:text-[#db4444]"
            >
              Log in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
