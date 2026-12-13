"use client";

import Link from "next/link";

import appStore from "@assets/AppStore.png";
import facebookIcon from "@assets/Icon-Facebook.png";
import instagramIcon from "@assets/icon-instagram.png";
import linkedInIcon from "@assets/Icon-Linkedin.png";
import twitterIcon from "@assets/Icon-Twitter.png";
import googlePlay from "@assets/GooglePlay.png";
import qrCode from "@assets/Qr Code.png";

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
    <path
      d="M4 12h14M12 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Footer = () => {
  return (
    <footer className="mt-16 bg-black text-white">
      <div className="container grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 sm:gap-9 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.45fr_1.25fr_1fr_0.9fr_1.15fr] lg:gap-7">
        {/* Subscribe */}
        <section>
          <Link
            href="/"
            className="font-montserrat text-[20px] font-bold tracking-tight"
          >
            Exclusive
          </Link>

          <h2 className="mt-4 text-[15px] font-medium">Subscribe</h2>

          <p className="mt-4 text-[11px]">Get 10% off your first order</p>

          <form
            className="mt-3 flex h-[34px] max-w-[146px] items-center rounded-[3px] border border-white px-2"
            onSubmit={(event) => event.preventDefault()}
          >
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>

            <input
              id="footer-email"
              type="email"
              placeholder="Enter your email"
              className="min-w-0 flex-1 bg-transparent text-[10px] text-white outline-none placeholder:text-white/45"
            />

            <button type="submit" aria-label="Subscribe">
              <ArrowIcon />
            </button>
          </form>
        </section>

        {/* Support */}
        <section>
          <h2 className="text-[15px] font-medium">Support</h2>

          <address className="mt-4 space-y-2 text-[11px] not-italic leading-[1.45]">
            <p>
              111 Bijoy sarani, Dhaka,
              <br />
              DH 1515, Bangladesh.
            </p>

            <a
              className="block transition hover:text-white/70"
              href="mailto:exclusive@gmail.com"
            >
              exclusive@gmail.com
            </a>

            <a
              className="block transition hover:text-white/70"
              href="tel:+88015888889999"
            >
              +88015-88888-9999
            </a>
          </address>
        </section>

        {/* Account */}
        <section>
          <h2 className="text-[15px] font-medium">Account</h2>

          <nav
            className="mt-4 flex flex-col gap-2 text-[11px]"
            aria-label="Account links"
          >
            <Link href="/myaccount">My Account</Link>
            <Link href="/login">Login / Register</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/wishlist">Wishlist</Link>
            <Link href="/shop">Shop</Link>
          </nav>
        </section>

        {/* Quick Links */}
        <section>
          <h2 className="text-[15px] font-medium">Quick Link</h2>

          <nav
            className="mt-4 flex flex-col gap-2 text-[11px]"
            aria-label="Quick links"
          >
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms Of Use</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </section>

        {/* Download App */}
        <section>
          <h2 className="text-[15px] font-medium">Download App</h2>

          <p className="mt-3 text-[8px] text-white/70">
            Save $3 with App New User Only
          </p>

          <div className="mt-1.5 flex gap-2">
            <img
              src={qrCode.src}
              alt="Scan to download the app"
              className="h-[58px] w-[58px] object-contain"
            />

            <div className="flex flex-col gap-2">
              <img
                src={googlePlay.src}
                alt="Get it on Google Play"
                className="h-[25px] w-[87px] object-contain"
              />

              <img
                src={appStore.src}
                alt="Download on the App Store"
                className="h-[25px] w-[87px] object-contain"
              />
            </div>
          </div>

          {/* Social Media */}
          <div
            className="mt-4 flex items-center gap-4"
            aria-label="Social media"
          >
            <a href="#" aria-label="Facebook">
              <img
                src={facebookIcon.src}
                alt=""
                className="h-4 w-4 object-contain"
              />
            </a>

            <a href="#" aria-label="Twitter">
              <img
                src={twitterIcon.src}
                alt=""
                className="h-4 w-4 object-contain"
              />
            </a>

            <a href="#" aria-label="Instagram">
              <img
                src={instagramIcon.src}
                alt=""
                className="h-4 w-4 object-contain"
              />
            </a>

            <a href="#" aria-label="LinkedIn">
              <img
                src={linkedInIcon.src}
                alt=""
                className="h-4 w-4 object-contain"
              />
            </a>
          </div>
        </section>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/15 py-3 text-center text-[10px] text-white/25">
        © Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  );
};

export default Footer;
