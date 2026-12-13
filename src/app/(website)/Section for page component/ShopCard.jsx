"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useCart } from "@/app/(website)/Context/CardContext";
import { useWishlist } from "@/app/(website)/Context/WishlistContext";
import reviewIcon from "@assets/Review icon.png";

const IconButton = ({ children, label, active = false, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    aria-pressed={active}
    className={`grid h-8 w-8 cursor-pointer place-items-center rounded-full transition ${
      active
        ? "bg-[#db4444] text-white"
        : "bg-white text-black hover:bg-[#db4444] hover:text-white"
    }`}
  >
    {children}
  </button>
);

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
    <path
      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const EyeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
    <path
      d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const Shopcard = ({ product }) => {
  const router = useRouter();
  const { addToCart, cartItems } = useCart();

  const { wishlistItems, toggleWishlist } = useWishlist();

  const isInCart = cartItems.some((item) => item.name === product.name);

  const isInWishlist = wishlistItems.some((item) => item.name === product.name);

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  return (
    <article className="min-w-0">
      <div className="group relative h-52 overflow-hidden rounded-[4px] bg-[#f5f5f5] px-3 pt-3 min-[430px]:h-44 sm:h-56 sm:px-4">
        {discount && (
          <span className="absolute top-3 left-3 z-10 rounded-sm bg-[#db4444] px-2 py-1 text-[10px] font-medium text-white">
            -{discount}%
          </span>
        )}

        {/* Wishlist and Quick View buttons */}
        <div className="absolute top-2.5 right-2.5 z-20 flex flex-col gap-2">
          <IconButton
            label={`${isInWishlist ? "Remove" : "Add"} ${product.name} ${
              isInWishlist ? "from" : "to"
            } wishlist`}
            active={isInWishlist}
            onClick={() => toggleWishlist(product)}
          >
            <HeartIcon />
          </IconButton>

          <IconButton
            label={`Quick view ${product.name}`}
            onClick={() =>
              router.push(`/product?item=${encodeURIComponent(product.name)}`)
            }
          >
            <EyeIcon />
          </IconButton>
        </div>

        {/* Product Image */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 430px) 100vw, (max-width: 768px) 50vw, 25vw"
          className="object-contain px-4 pt-3 pb-5 transition-transform duration-300 ease-out group-hover:scale-110"
        />

        {/* Cart button */}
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
              router.push("/cart");
            }}
          className="absolute right-0 bottom-0 left-0 z-20 cursor-pointer translate-y-full bg-black py-2.5 text-xs font-medium text-white transition duration-200 group-hover:translate-y-0 focus:translate-y-0 max-sm:translate-y-0"
          >
            Add To Cart
          </button>
        )}
      </div>

      {/* Product Name */}
      <h3 className="mt-3 truncate font-poppins text-xs font-medium text-black">
        <Link
          href={`/product?item=${encodeURIComponent(product.name)}`}
          className="hover:text-[#db4444]"
        >
          {product.name}
        </Link>
      </h3>

      {/* Product Price */}
      <div className="mt-1 flex items-center gap-3 text-xs font-medium">
        <span className="text-[#db4444]">${product.price}</span>

        {product.oldPrice && (
          <span className="text-[#7d8184] line-through">
            ${product.oldPrice}
          </span>
        )}
      </div>

      {/* Rating */}
      <div className="mt-1.5 flex items-center gap-1">
        <div
          className="flex text-[#ffad33] gap-1.5"
          aria-label={`${product.rating} out of 5 stars`}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <Image
              key={star}
              src={reviewIcon}
              alt=""
              width={15}
              height={15}
              className={`h-3.5 w-3.5 ${
                star > Math.ceil(product.rating) ? "opacity-30 grayscale" : ""
              }`}
              aria-hidden="true"
            />
          ))}
        </div>

        <span className="text-[11px] font-medium text-[#7d8184]">
          ({product.reviews})
        </span>
      </div>
    </article>
  );
};

export default Shopcard;
