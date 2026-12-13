import Image from "next/image";
import Link from "next/link";

import loginImage from "@assets/login.jpg";

export default function SignupPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-1 items-center px-4 py-10 sm:px-6 md:py-12 lg:px-8 lg:min-h-[620px] lg:py-16">
      <section className="grid w-full items-center gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] md:gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,.8fr)] lg:gap-20">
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
            Create an account
          </h1>
          <p className="mt-5 text-sm text-black">Enter your details below</p>
          <form className="mt-9 space-y-6">
            <label className="block">
              <span className="sr-only">Name</span>
              <input type="text" name="name" placeholder="Name" className="w-full border-b border-[#7d8184] pb-2 text-sm text-black outline-none placeholder:text-[#7d8184] focus:border-black" required />
            </label>
            <label className="block">
              <span className="sr-only">Email or phone number</span>
              <input type="text" name="emailOrPhone" placeholder="Email or Phone Number" className="w-full border-b border-[#7d8184] pb-2 text-sm text-black outline-none placeholder:text-[#7d8184] focus:border-black" required />
            </label>
            <label className="block">
              <span className="sr-only">Password</span>
              <input type="password" name="password" placeholder="Password" className="w-full border-b border-[#7d8184] pb-2 text-sm text-black outline-none placeholder:text-[#7d8184] focus:border-black" required />
            </label>
            <button type="submit" className="w-full rounded-[4px] bg-[#db4444] py-4 text-sm font-medium text-white transition hover:bg-[#bd3434]">
              Create Account
            </button>
            <button type="button" className="flex w-full items-center justify-center gap-4 rounded-[4px] border border-[#7d8184] py-4 text-sm text-black transition hover:bg-[#f5f5f5]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path fill="#4285F4" d="M21.35 12.23c0-.71-.06-1.22-.2-1.75H12v3.31h5.37c-.11.82-.71 2.05-2.05 2.88l-.02.11 2.98 2.31.21.02c1.94-1.79 3.06-4.43 3.06-7.58Z"/><path fill="#34A853" d="M12 21.75c2.63 0 4.84-.87 6.46-2.37l-3.08-2.39c-.82.57-1.92.97-3.38.97a5.86 5.86 0 0 1-5.53-4.04l-.1.01-3.1 2.4-.03.1A9.76 9.76 0 0 0 12 21.75Z"/><path fill="#FBBC05" d="M6.47 13.92A5.95 5.95 0 0 1 6.16 12c0-.67.12-1.32.3-1.92v-.12l-3.14-2.44-.1.05A9.73 9.73 0 0 0 2.25 12c0 1.61.39 3.14.97 4.43l3.25-2.51Z"/><path fill="#EA4335" d="M12 6.04c1.84 0 3.08.8 3.79 1.46l2.77-2.7C16.83 3.19 14.63 2.25 12 2.25a9.76 9.76 0 0 0-8.78 5.32l3.24 2.5A5.87 5.87 0 0 1 12 6.04Z"/></svg>
              Sign up with Google
            </button>
          </form>
          <p className="mt-8 text-center text-sm text-[#7d8184]">
            Already have account? <Link href="/login" className="border-b border-[#7d8184] pb-1 text-black hover:text-[#db4444]">Log in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
