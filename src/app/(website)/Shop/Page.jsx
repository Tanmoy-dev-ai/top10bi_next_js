"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Shopcard from "../Section for page component/ShopCard";

import keyboard from "@assets/Keyboard.png";
import monitor from "@assets/Monitor.png";
import cpucooler from "@assets/cpucooler.png";
import gamepad from "@assets/Gamepad.png";
import chair from "@assets/Chair.png";
import camera from "@assets/DSLR_Camera.png";

const products = [
  {
    name: "AK-900 Wired Keyboard",
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 75,
    image: keyboard,
  },
  {
    name: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    rating: 5,
    reviews: 99,
    image: monitor,
  },
  {
    name: "RGB liquid CPU Cooler",
    price: 160,
    oldPrice: 170,
    rating: 4,
    reviews: 65,
    image: cpucooler,
  },
  {
    name: "HAVIT HV-G92 Gamepad",
    price: 120,
    oldPrice: 160,
    rating: 5,
    reviews: 88,
    image: gamepad,
  },
  {
    name: "S-Series Comfort Chair",
    price: 375,
    oldPrice: 400,
    rating: 4,
    reviews: 99,
    image: chair,
  },
  {
    name: "Canon EOS DSLR Camera",
    price: 360,
    oldPrice: 400,
    rating: 4,
    reviews: 95,
    image: camera,
  },
  {
    name: "AK-900 Wired Keyboard",
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 75,
    image: keyboard,
  },
  {
    name: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    rating: 5,
    reviews: 99,
    image: monitor,
  },
  {
    name: "RGB liquid CPU Cooler",
    price: 160,
    oldPrice: 170,
    rating: 4,
    reviews: 65,
    image: cpucooler,
  },
  {
    name: "HAVIT HV-G92 Gamepad",
    price: 120,
    oldPrice: 160,
    rating: 5,
    reviews: 88,
    image: gamepad,
  },
  {
    name: "S-Series Comfort Chair",
    price: 375,
    oldPrice: 400,
    rating: 4,
    reviews: 99,
    image: chair,
  },
  {
    name: "Canon EOS DSLR Camera",
    price: 360,
    oldPrice: 400,
    rating: 4,
    reviews: 95,
    image: camera,
  },
];

const categories = [
  "Woman's Fashion",
  "Men's Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby's & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

const colors = [
  ["Color 1", "bg-black"],
  ["Color 2", "bg-[#db4444]"],
  ["Color 3", "bg-[#00ff66]"],
];

const Shop = () => {
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);

  const pages = Math.ceil(products.length / perPage);

  const visibleProducts = useMemo(
    () => products.slice((page - 1) * perPage, page * perPage),
    [page, perPage],
  );

  const changePerPage = (event) => {
    setPerPage(Number(event.target.value));
    setPage(1);
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  const goToPage = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="container min-w-0 pt-5 pb-10 sm:pt-8 sm:pb-16 lg:pt-12 lg:pb-24">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="text-[10px] text-[#7d8184] sm:text-xs"
      >
        <Link href="/" className="transition hover:text-[#db4444]">
          Home
        </Link>

        <span className="mx-2 sm:mx-3">/</span>

        <span className="text-black">Shop</span>
      </nav>

      {/* Shop Heading */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 sm:mt-7">
        <h1 className="font-poppins text-lg font-semibold text-black sm:text-xl lg:text-2xl">
          Shop
        </h1>

        <label className="flex items-center gap-1.5 text-[10px] text-[#7d8184] sm:gap-2 sm:text-xs">
          Show:
          <select
            value={perPage}
            onChange={changePerPage}
            className="h-7 rounded-[4px] border border-[#d9d9d9] bg-white px-1.5 text-[10px] text-black outline-none focus:border-[#db4444] sm:h-8 sm:px-3 sm:text-xs"
            aria-label="Products per page"
          >
            <option value={6}>6</option>
            <option value={9}>9</option>
            <option value={12}>12</option>
          </select>
        </label>
      </div>

      {/* Main Layout: Sidebar + Products */}
      <div className="mt-6 grid grid-cols-[100px_minmax(0,1fr)] gap-3 min-[480px]:grid-cols-[125px_minmax(0,1fr)] min-[480px]:gap-4 sm:grid-cols-[145px_minmax(0,1fr)] sm:gap-5 md:grid-cols-[170px_minmax(0,1fr)] md:gap-6 lg:mt-8 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-10">
        {/* Sidebar */}
        <aside
          className="min-w-0 border-r border-[#e5e5e5] pr-2 sm:pr-4 md:pr-5 lg:pr-7"
          aria-label="Product filters"
        >
          {/* Categories */}
          <h2 className="font-poppins text-[10px] font-semibold text-black sm:text-xs md:text-sm">
            Shop by Category
          </h2>

          <ul className="mt-3 space-y-2 text-[9px] text-black sm:text-[10px] md:text-xs">
            {categories.map((category) => (
              <li key={category}>
                <button
                  type="button"
                  className="w-full cursor-pointer break-words text-left leading-relaxed transition hover:text-[#db4444]"
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>

          {/* Colors */}
          <div className="mt-6 sm:mt-7 lg:mt-8">
            <h2 className="font-poppins text-[10px] font-semibold text-black sm:text-xs md:text-sm">
              Shop by Color
            </h2>

            <ul className="mt-3 space-y-2">
              {colors.map(([color, className]) => (
                <li key={color}>
                  <button
                    type="button"
                    className="flex cursor-pointer items-center gap-1.5 text-[9px] text-[#7d8184] transition hover:text-black sm:gap-2 sm:text-[10px] md:text-xs"
                  >
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${className}`}
                    />

                    {color}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Products Section */}
        <section aria-label="Products" className="min-w-0">
          {/* Products Count */}
          <p className="mb-3 text-[9px] text-[#7d8184] sm:mb-5 sm:text-[10px] md:text-xs">
            Showing {(page - 1) * perPage + 1}–
            {Math.min(page * perPage, products.length)} of {products.length}{" "}
            products
          </p>

          {/* Products Grid */}
          <div className="grid min-w-0 grid-cols-2 gap-x-2 gap-y-5 min-[480px]:gap-x-3 sm:gap-x-4 sm:gap-y-7 md:grid-cols-3 md:gap-x-5 md:gap-y-8 lg:gap-x-6 lg:gap-y-9">
            {visibleProducts.map((product, index) => (
              <Shopcard key={`${product.name}-${index}`} product={product} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 sm:mt-12">
            <button
              type="button"
              onClick={() => goToPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="rounded-[4px] border border-[#d9d9d9] px-2.5 py-2 text-[9px] font-medium text-black transition hover:border-[#db4444] hover:bg-[#db4444] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:py-2.5 sm:text-[10px] md:px-5 md:text-xs"
            >
              Previous
            </button>

            <span className="text-[9px] text-[#7d8184] sm:text-[10px] md:text-xs">
              Page {page} of {pages}
            </span>

            <button
              type="button"
              onClick={() => goToPage(Math.min(pages, page + 1))}
              disabled={page === pages}
              className="rounded-[4px] bg-[#db4444] px-3 py-2 text-[9px] font-medium text-white transition hover:bg-[#bc3030] disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:py-2.5 sm:text-[10px] md:px-5 md:text-xs"
            >
              Next
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Shop;
