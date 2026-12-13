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
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };
  const goToPage = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <main className="container pb-16 pt-8 sm:pb-24 sm:pt-12">
      <nav aria-label="Breadcrumb" className="text-xs text-[#7d8184]">
        <Link href="/" className="transition hover:text-[#db4444]">
          Home
        </Link>
        <span className="mx-3">/</span>
        <span className="text-black">Shop</span>
      </nav>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-poppins text-xl font-semibold text-black sm:text-2xl">
          Shop
        </h1>
        <label className="flex items-center gap-2 text-xs text-[#7d8184]">
          Show:
          <select
            value={perPage}
            onChange={changePerPage}
            className="h-7 rounded-[4px] border border-[#d9d9d9] bg-white px-3 text-xs text-black outline-none focus:border-[#db4444]"
            aria-label="Products per page"
          >
            <option value={6}>6</option>
            <option value={9}>9</option>
            <option value={12}>12</option>
          </select>
        </label>
      </div>
      <div className="mt-8 grid gap-9 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-12">
        <aside
          className="border-b border-[#e5e5e5] pb-6 lg:border-r lg:border-b-0 lg:pb-0 lg:pr-8"
          aria-label="Product filters"
        >
          <h2 className="font-poppins text-sm font-semibold text-black">
            Shop by Category
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-black sm:grid-cols-3 lg:block lg:space-y-2">
            {categories.map((category) => (
              <li key={category}>
                <button
                  type="button"
                  className="cursor-pointer text-left transition hover:text-[#db4444]"
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-8 sm:max-w-sm lg:max-w-none">
            <h2 className="font-poppins text-sm font-semibold text-black">
              Shop by Color
            </h2>
            <ul className="mt-3 space-y-2">
              {colors.map(([color, className]) => (
                <li key={color}>
                  <button
                    type="button"
                    className="flex cursor-pointer items-center gap-2 text-xs text-[#7d8184] transition hover:text-black"
                  >
                    <span className={`h-2 w-2 rounded-full ${className}`} />
                    {color}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <section aria-label="Products">
          <p className="mb-5 text-xs text-[#7d8184]">
            Showing {(page - 1) * perPage + 1}–
            {Math.min(page * perPage, products.length)} of {products.length}{" "}
            products
          </p>
          <div className="grid grid-cols-1 gap-x-6 gap-y-9 min-[430px]:grid-cols-2 md:grid-cols-3">
            {visibleProducts.map((product, index) => (
              <Shopcard key={`${product.name}-${index}`} product={product} />
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goToPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="rounded-[4px] border border-[#d9d9d9] px-5 py-2.5 text-xs font-medium text-black transition hover:border-[#db4444] hover:bg-[#db4444] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-xs text-[#7d8184]">
              Page {page} of {pages}
            </span>
            <button
              type="button"
              onClick={() => goToPage(Math.min(pages, page + 1))}
              disabled={page === pages}
              className="rounded-[4px] bg-[#db4444] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#bc3030] disabled:cursor-not-allowed disabled:opacity-40"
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
