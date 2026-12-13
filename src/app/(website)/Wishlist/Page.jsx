"use client";

import Link from "next/link";
import { useCart } from "../Context/CardContext";
import { useWishlist } from "../Context/WishlistContext";
import Exploringproductscard from "../Section for page component/Exploringproductscard";
import gamingLaptop from "@assets/Gaming_laptop.png";
import monitor from "@assets/Monitor.png";
import gamepad from "@assets/Gamepad.png";
import keyboard from "@assets/Keyboard.png";

const justForYouProducts = [
  {
    name: "ASUS FHD Gaming Laptop",
    price: 960,
    oldPrice: 1160,
    rating: 5,
    reviews: 65,
    image: gamingLaptop,
  },
  {
    name: "IPS LCD Gaming Monitor",
    price: 1160,
    rating: 5,
    reviews: 65,
    image: monitor,
  },
  {
    name: "HAVIT HV-G92 Gamepad",
    price: 560,
    rating: 5,
    reviews: 65,
    image: gamepad,
  },
  {
    name: "AK-900 Wired Keyboard",
    price: 200,
    rating: 5,
    reviews: 65,
    image: keyboard,
  },
];

const TrashIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="h-3.5 w-3.5"
    aria-hidden="true"
  >
    <path
      d="M4 7h16m-10-3h4m-9 3 1 13h12l1-13M10 11v5m4-5v5"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { cartItems, addToCart } = useCart();

  const moveAllToBag = () => wishlistItems.forEach(addToCart);

  return (
    <main className="container py-10 sm:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-poppins text-sm font-medium text-black">
          Wishlist ({wishlistItems.length})
        </h1>
        {wishlistItems.length > 0 && (
          <button
            type="button"
            onClick={moveAllToBag}
            className="rounded-[4px] border border-[#777] px-7 py-3 text-xs font-medium transition hover:border-[#db4444] hover:text-[#db4444]"
          >
            Move All To Bag
          </button>
        )}
      </div>

      {wishlistItems.length === 0 ? (
        <section className="py-20 text-center">
          <h2 className="font-poppins text-2xl font-semibold text-black">
            Your wishlist is empty
          </h2>
          <p className="mt-3 text-xs text-[#7d8184]">
            Save products you love to find them here later.
          </p>
          <Link
            href="/"
            className="mt-7 inline-flex rounded-[4px] bg-[#db4444] px-7 py-3 text-xs font-medium text-white"
          >
            Explore Products
          </Link>
        </section>
      ) : (
        <div className="mt-9 grid grid-cols-1 gap-6 min-[430px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {wishlistItems.map((product) => {
            const isInCart = cartItems.some(
              (item) => item.name === product.name,
            );
            const discount = product.oldPrice
              ? Math.round(
                  ((product.oldPrice - product.price) / product.oldPrice) * 100,
                )
              : null;
            return (
              <article key={product.name} className="min-w-0">
                <div className="group relative h-52 overflow-hidden rounded-[4px] bg-[#f5f5f5] px-3 py-3 min-[430px]:h-44 sm:h-56 sm:px-4">
                  {discount && (
                    <span className="absolute top-3 left-3 rounded-sm bg-[#db4444] px-2 py-1 text-[10px] font-medium text-white">
                      -{discount}%
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.name)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute top-2.5 right-2.5 z-20 grid h-8 w-8 place-items-center rounded-full bg-white text-black transition hover:bg-[#db4444] hover:text-white"
                  >
                    <TrashIcon />
                  </button>
                  <img
                    src={product.image.src ?? product.image}
                    alt={product.name}
                    className="h-full w-full object-contain px-3 py-3 transition-transform duration-300 ease-out group-hover:scale-110"
                  />
                  {isInCart ? (
                    <Link
                      href="/cart"
                      className="absolute right-0 bottom-0 left-0 z-20 translate-y-full bg-black py-2.5 text-center text-xs font-medium text-white transition duration-200 group-hover:translate-y-0 focus:translate-y-0 max-sm:translate-y-0"
                    >
                      View Cart
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(product);
                      }}
                      className="absolute right-0 bottom-0 left-0 z-20 cursor-pointer translate-y-full bg-black py-2.5 text-xs font-medium text-white transition duration-200 group-hover:translate-y-0 focus:translate-y-0 max-sm:translate-y-0"
                    >
                      Add To Cart
                    </button>
                  )}
                </div>
                <h2 className="mt-3 truncate font-poppins text-xs font-medium text-black">
                  {product.name}
                </h2>
                <div className="mt-1 flex items-center gap-3 text-xs font-medium">
                  <span className="text-[#db4444]">${product.price}</span>
                  {product.oldPrice && (
                    <span className="text-[#7d8184] line-through">
                      ${product.oldPrice}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <section className="mt-16 sm:mt-24" aria-labelledby="just-for-you-title">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="h-10 w-5 rounded-sm bg-[#db4444]"
              aria-hidden="true"
            />
            <h2
              id="just-for-you-title"
              className="font-poppins text-sm font-medium text-black"
            >
              Just For You
            </h2>
          </div>
          <Link
            href="/"
            className="rounded-[4px] border border-[#777] px-7 py-3 text-xs font-medium transition hover:border-[#db4444] hover:text-[#db4444]"
          >
            See All
          </Link>
        </div>
        <div className="mt-9 grid grid-cols-1 gap-6 min-[430px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {justForYouProducts.map((product) => (
            <Exploringproductscard key={product.name} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Wishlist;
