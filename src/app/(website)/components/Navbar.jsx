```jsx
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

import addToCartIcon from "@assets/Addtocart.png";
import wishlistIcon from "@assets/Wishlist.png";
import userIcon from "@assets/user.png";
import accountMenuIcon from "@assets/user_icon_my_account.png";
import orderMenuIcon from "@assets/icon_shop.png";
import cancellationMenuIcon from "@assets/icon-cancel.png";
import reviewsMenuIcon from "@assets/Icon-Reviews.png";
import logoutMenuIcon from "@assets/Icon-logout.png";

import { useCart } from "@/app/(website)/Context/CardContext";
import { useWishlist } from "@/app/(website)/Context/WishlistContext";
import { products } from "@/app/(website)/Data/Products";

const languages = ["English", "Bengali", "Hindi"];

const accountMenuItems = [
  { label: "Manage My Account", href: "/myaccount", icon: accountMenuIcon },
  { label: "My Order", href: "/myorders", icon: orderMenuIcon },
  {
    label: "My Cancellations",
    href: "/cancellations",
    icon: cancellationMenuIcon,
  },
  { label: "My Reviews", href: "/reviews", icon: reviewsMenuIcon },
  { label: "Logout", href: "/logout", icon: logoutMenuIcon },
];

export default function Navbar() {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();

  const router = useRouter();
  const pathname = usePathname();

  const [searchQuery, setSearchQuery] = useState("");
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [isNearTop, setIsNearTop] = useState(true);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const languageMenuRef = useRef(null);
  const lastScrollY = useRef(0);

  const matchingProducts = searchQuery.trim()
    ? products
        .filter((product) =>
          product.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
        )
        .slice(0, 4)
    : [];

  // Close language menu
  useEffect(() => {
    const closeLanguageMenu = (event) => {
      if (!languageMenuRef.current?.contains(event.target)) {
        setIsLanguageMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsLanguageMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", closeLanguageMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", closeLanguageMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Search submit
  const submitSearch = (event) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (query) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  const openSearchResult = (productName) => {
    router.push(`/search?q=${encodeURIComponent(productName)}`);
    setSearchQuery("");
  };

  // Navbar scroll behavior
  useEffect(() => {
    const topLockPosition = 80;
    const scrollTolerance = 6;

    const updateNavbar = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= topLockPosition) {
        setIsNearTop(true);
        setIsNavVisible(true);
      } else {
        setIsNearTop(false);

        if (currentScrollY > lastScrollY.current + scrollTolerance) {
          setIsNavVisible(false);
        } else if (currentScrollY < lastScrollY.current - scrollTolerance) {
          setIsNavVisible(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });

    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  // Active navigation link
  const navLinkClass = (href, exact = false) => {
    const isActive = exact
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

    return `border-b ${
      isActive ? "border-black" : "border-transparent hover:border-black"
    }`;
  };

  return (
    <div className="sticky top-0 z-50">
      {/* Top Header */}
      <header
        className={`relative z-[60] flex h-7 items-center overflow-visible bg-black font-sans text-[9px] text-white transition-[transform,opacity] duration-300 ${
          isNearTop
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        }`}
      >
        <div className="container relative flex h-full items-center">
          <p className="min-w-0 flex-1 text-center leading-tight sm:pr-4">
            <span className="sm:hidden">Summer Sale - OFF 50%!</span>
            <span className="hidden sm:inline">
              Summer Sale For All Swim Suits And Free Express Delivery - OFF
              50%!
            </span>{" "}
            <Link
              href="/"
              className="font-semibold underline underline-offset-2"
            >
              ShopNow
            </Link>
          </p>

          {/* Language Selector */}
          <div
            ref={languageMenuRef}
            className="relative ml-auto translate-x-0.5"
          >
            <button
              type="button"
              className="flex items-center whitespace-nowrap"
              aria-expanded={isLanguageMenuOpen}
              aria-haspopup="listbox"
              aria-label="Choose language"
              onClick={() => setIsLanguageMenuOpen((open) => !open)}
            >
              {selectedLanguage}
              <svg
                aria-hidden="true"
                className={`h-3 w-3 transition-transform ${
                  isLanguageMenuOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="m3.5 4.75 2.5 2.5 2.5-2.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </button>

            {isLanguageMenuOpen && (
              <ul
                className="absolute right-0 top-full z-[100] mt-1 min-w-20 overflow-hidden rounded bg-white py-1 text-black shadow-lg"
                role="listbox"
                aria-label="Languages"
              >
                {languages.map((language) => (
                  <li key={language}>
                    <button
                      type="button"
                      className={`block w-full px-3 py-1 text-left hover:bg-gray-100 ${
                        selectedLanguage === language ? "font-semibold" : ""
                      }`}
                      role="option"
                      aria-selected={selectedLanguage === language}
                      onClick={() => {
                        setSelectedLanguage(language);
                        setIsLanguageMenuOpen(false);
                      }}
                    >
                      {language}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </header>

      {/* Main Navbar */}
      <nav
        className={`border-b border-black/20 bg-white transition-transform duration-300 ease-out ${
          isNearTop
            ? "translate-y-0"
            : isNavVisible
              ? "-translate-y-7"
              : "-translate-y-[calc(100%+1.75rem)]"
        }`}
        aria-label="Main navigation"
      >
        <div className="container flex flex-wrap items-center justify-between gap-4 pt-4 pb-3 sm:gap-6 sm:pt-6 sm:pb-2.5">
          {/* Logo */}
          <Link
            href="/"
            className="mr-auto font-montserrat text-lg font-bold tracking-[0.03em] text-black sm:mr-12 sm:text-xl"
          >
            Exclusive
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-10 font-poppins text-[11px] text-black md:flex">
            <Link href="/" className={navLinkClass("/", true)}>
              Home
            </Link>

            <Link href="/contact" className={navLinkClass("/contact")}>
              Contact
            </Link>

            <Link href="/about" className={navLinkClass("/about")}>
              About
            </Link>

            <Link
              href="/Signup"
              className="border-b border-transparent hover:border-black"
            >
              Sign Up
            </Link>
          </div>

          {/* Navbar Icons */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Desktop Search */}
            <form
              onSubmit={submitSearch}
              className="relative hidden h-9 w-52 items-center gap-2 rounded-[4px] bg-[#f5f5f5] px-3 lg:flex"
            >
              <span className="sr-only">Search products</span>

              <input
                type="search"
                placeholder="What are you looking for?"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="min-w-0 flex-1 bg-transparent font-poppins text-[10px] text-black outline-none placeholder:text-black/60"
              />

              <button
                type="submit"
                aria-label="Search"
                className="shrink-0 text-black hover:text-[#db4444]"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="m16 16 4.25 4.25" />
                </svg>
              </button>

              {matchingProducts.length > 0 && (
                <div
                  className="absolute top-[calc(100%+8px)] right-0 z-30 w-80 overflow-hidden rounded border border-[#e5e5e5] bg-white py-2 shadow-lg"
                  role="listbox"
                  aria-label="Matching products"
                >
                  {matchingProducts.map((product) => (
                    <button
                      key={product.name}
                      type="button"
                      onClick={() => openSearchResult(product.name)}
                      className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-[#f5f5f5]"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded bg-[#f5f5f5] p-1">
                        <img
                          src={product.image.src ?? product.image}
                          alt=""
                          className="h-full w-full object-contain"
                        />
                      </span>

                      <span className="min-w-0">
                        <span className="block truncate font-poppins text-xs font-medium text-black">
                          {product.name}
                        </span>

                        <span className="mt-1 flex gap-2 font-poppins text-[11px] font-medium">
                          <span className="text-[#db4444]">
                            ${product.price}
                          </span>

                          {product.oldPrice && (
                            <span className="text-[#7d8184] line-through">
                              ${product.oldPrice}
                            </span>
                          )}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </form>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label={`Wishlist, ${wishlistCount} items`}
              className="relative shrink-0"
            >
              <img
                src={wishlistIcon.src}
                alt=""
                className="h-5 w-5 object-contain"
              />

              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-[#db4444] px-1 text-[9px] font-semibold text-white">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              aria-label={`Shopping cart, ${itemCount} items`}
              className="relative shrink-0"
            >
              <img
                src={addToCartIcon.src}
                alt=""
                className="h-5 w-5 object-contain"
              />

              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-[#db4444] px-1 text-[9px] font-semibold text-white">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </Link>

            {/* Compact User Account Menu */}
            <div className="group relative shrink-0 before:absolute before:top-full before:right-0 before:h-2 before:w-36">
              <button
                type="button"
                aria-label="Open account menu"
                aria-haspopup="menu"
                className="grid h-7 w-7 place-items-center rounded-full transition-colors duration-150 group-hover:bg-[#db4444] group-focus-within:bg-[#db4444]"
              >
                <img
                  src={userIcon.src}
                  alt=""
                  className="h-5 w-5 object-contain transition-[filter] duration-150 group-hover:invert group-focus-within:invert"
                />
              </button>

              <div
                role="menu"
                aria-label="Account menu"
                className="invisible absolute right-0 top-[calc(100%+6px)] z-50 w-48 translate-y-1 rounded-md bg-[linear-gradient(115deg,#563d5b_0%,#0d0a0f_100%)] px-3 py-2 text-white opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:w-52"
              >
                <div className="grid gap-1">
                  {accountMenuItems.map(({ label, href, icon }) => (
                    <Link
                      key={label}
                      href={href}
                      role="menuitem"
                      className="flex min-h-9 items-center gap-3 rounded px-2 py-1.5 font-poppins text-xs transition-colors hover:bg-white/10 sm:text-sm"
                    >
                      <span className="grid h-5 w-5 shrink-0 place-items-center">
                        <img
                          src={icon.src}
                          alt=""
                          className="max-h-full max-w-full object-contain"
                        />
                      </span>

                      <span>{label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              className="grid h-8 w-8 place-items-center rounded border border-black/15 text-black md:hidden"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
            >
              <span className="sr-only">Menu</span>

              <span className="flex w-4 flex-col gap-1">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-full bg-current" />
                <span className="h-px w-full bg-current" />
              </span>
            </button>
          </div>

          {/* Mobile Search */}
          <form
            onSubmit={submitSearch}
            className="relative order-3 flex h-10 w-full items-center gap-2 rounded-[4px] bg-[#f5f5f5] px-3 md:hidden"
          >
            <label htmlFor="mobile-product-search" className="sr-only">
              Search products
            </label>

            <input
              id="mobile-product-search"
              type="search"
              placeholder="What are you looking for?"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent font-poppins text-xs text-black outline-none placeholder:text-black/60"
            />

            <button
              type="submit"
              aria-label="Search"
              className="shrink-0 text-black"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.25 4.25" />
              </svg>
            </button>
          </form>

          {/* Mobile Navigation Links */}
          {isMobileMenuOpen && (
            <div className="order-4 grid w-full gap-4 border-t border-black/10 pt-4 pb-1 md:hidden">
              <Link
                href="/"
                className={navLinkClass("/", true)}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>

              <Link
                href="/contact"
                className={navLinkClass("/contact")}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>

              <Link
                href="/about"
                className={navLinkClass("/about")}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>

              <Link
                href="/Signup"
                className="border-b border-transparent hover:border-black"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}