"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import reviewIcon from "@assets/Review icon.png";
import deliveryIcon from "@assets/icon-delivery Black.png";
import returnIcon from "@assets/Icon-return.png";
import { products } from "../Data/Products";
import { useCart } from "../Context/CardContext";
import { useWishlist } from "../Context/WishlistContext";

const StarRating = ({ rating, reviews }) => (
  <div className="flex items-center gap-4 text-xs">
    <div
      className="flex gap-1.5 text-[#ffad33]"
      aria-label={`${rating} out of 5  stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Image
          key={star}
          src={reviewIcon}
          alt=""
          width={15}
          height={15}
          className={`h-4 w-4 ${star > Math.ceil(rating) ? "opacity-30 grayscale" : ""}`}
          aria-hidden="true"
        />
      ))}
    </div>
    <span className="text-[#7d8184]">({reviews} Reviews)</span>
    <span className="h-4 w-px bg-[#bfbfbf]" />
    <span className="text-[#00a651]">In Stock</span>
  </div>
);

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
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

function RelatedCard({
  product,
  isInCart,
  isInWishlist,
  onAddToCart,
  onToggleWishlist,
  onSelect,
}) {
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;
  return (
    <article className="group min-w-0 text-left">
      <div className="relative h-44 overflow-hidden rounded-[4px] bg-[#f5f5f5] p-5 sm:h-52 sm:px-4 sm:pt-3">
        {discount && (
          <span className="absolute top-3 left-3 rounded-sm bg-[#db4444] px-2 py-1 text-[10px] font-medium text-white">
            -{discount}%
          </span>
        )}
        <div className="absolute top-2.5 right-2.5 z-20 flex flex-col gap-2">
          <button
            type="button"
            onClick={onToggleWishlist}
            aria-label={`${isInWishlist ? "Remove" : "Add"} ${product.name} ${isInWishlist ? "from" : "to"} wishlist`}
            aria-pressed={isInWishlist}
            className={`grid h-8 w-8 cursor-pointer place-items-center rounded-full transition ${isInWishlist ? "bg-[#db4444] text-white" : "bg-white text-black hover:bg-[#db4444] hover:text-white"}`}
          >
            <HeartIcon />
          </button>
          <button
            type="button"
            onClick={onSelect}
            aria-label={`Quick view ${product.name}`}
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-white text-black transition hover:bg-[#db4444] hover:text-white"
          >
            <EyeIcon />
          </button>
        </div>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-contain p-7 transition-transform duration-300 ease-out group-hover:scale-110"
        />
        <button
          type="button"
          onClick={onAddToCart}
          className="absolute right-0 bottom-0 left-0 z-20 cursor-pointer translate-y-full bg-black py-2.5 text-xs font-medium text-white transition duration-200 group-hover:translate-y-0 focus:translate-y-0"
        >
          {isInCart ? "View Cart" : "Add To Cart"}
        </button>
      </div>
      <h3 className="mt-3 truncate font-poppins text-xs font-medium text-black">
        <button
          type="button"
          onClick={onSelect}
          className="cursor-pointer hover:text-[#db4444]"
        >
          {product.name}
        </button>
      </h3>
      <div className="mt-1 flex items-center gap-3 text-xs font-medium">
        <span className="text-[#db4444]">${product.price}</span>
        {product.oldPrice && (
          <span className="text-[#7d8184] line-through">
            ${product.oldPrice}
          </span>
        )}
      </div>
      <div className="mt-1.5 flex items-center gap-1">
        <StarRating rating={product.rating} reviews={product.reviews} />
      </div>
    </article>
  );
}

export default function Product({ initialProduct }) {
  const [product, setProduct] = useState(initialProduct);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("#000000");
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedView, setSelectedView] = useState(0);
  const { addToCart, cartItems } = useCart();
  const { wishlistItems, toggleWishlist } = useWishlist();
  const relatedProducts = useMemo(
    () =>
      products
        .filter(
          (item) =>
            item.category === product.category && item.name !== product.name,
        )
        .slice(0, 4),
    [product],
  );
  const isInWishlist = wishlistItems.some((item) => item.name === product.name);
  // Every thumbnail belongs to the selected product. Add `gallery` to a
  // product in Products.js later to provide real additional product angles.
  const gallery = product.gallery?.length ? product.gallery : [product.image];

  const selectRelated = (nextProduct) => {
    setProduct(nextProduct);
    setQuantity(1);
    setSelectedView(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="container pb-16 pt-8 sm:pb-24 sm:pt-12">
      <nav aria-label="Breadcrumb" className="text-xs text-[#7d8184]">
        <Link href="/" className="hover:text-[#db4444]">
          Account
        </Link>
        <span className="mx-3">/</span>
        <Link href="/shop" className="hover:text-[#db4444]">
          Gaming
        </Link>
        <span className="mx-3">/</span>
        <span className="text-black">{product.name}</span>
      </nav>
      <section
        className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(300px,.7fr)] lg:gap-16"
        aria-label="Product details"
      >
        <div className="grid gap-4 sm:grid-cols-[110px_minmax(0,1fr)]">
          <div className="order-2 flex gap-3 sm:order-1 sm:flex-col">
            {gallery.map((image, index) => (
              <button
                key={`${product.name}-${index}`}
                type="button"
                onClick={() => setSelectedView(index)}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-[4px] bg-[#f5f5f5] p-2 focus:outline-2 focus:outline-[#db4444] sm:h-24 sm:w-24 ${selectedView === index ? "outline-2 outline-[#db4444]" : ""}`}
                aria-label={`View ${product.name} image ${index + 1}`}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-contain p-2"
                />
              </button>
            ))}
          </div>
          <div className="relative order-1 flex min-h-[320px] items-center justify-center rounded-[4px] bg-[#f5f5f5] p-8 sm:order-2 sm:min-h-[440px]">
            <Image
              src={gallery[selectedView]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-contain p-8 sm:p-12"
            />
          </div>
        </div>
        <div className="max-w-[420px]">
          <h1 className="font-inter text-2xl leading-tight font-semibold tracking-[0.02em] text-black sm:text-[28px]">
            {product.name}
          </h1>
          <div className="mt-3">
            <StarRating rating={product.rating} reviews={product.reviews} />
          </div>
          <p className="mt-4 text-2xl font-normal text-black">
            ${product.price}.00
          </p>
          <p className="mt-5 border-b border-black pb-6 text-xs leading-relaxed text-black">
            {product.description} Every order is quality checked and packed with
            care.
          </p>
          <div className="mt-6 flex items-center gap-5">
            <span className="text-lg text-black">Colours:</span>
            {["#000000", "#db4444"].map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setSelectedColor(color)}
                aria-label={`Select ${color} colour`}
                className={`h-5 w-5 rounded-full border-2 ${selectedColor === color ? "border-black ring-2 ring-white outline outline-black" : "border-transparent"}`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="mt-5 flex items-center gap-5">
            <span className="text-lg text-black">Size:</span>
            <div className="flex gap-2">
              {["XS", "S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`h-8 min-w-8 rounded-[4px] border px-2 text-xs font-medium ${selectedSize === size ? "border-[#db4444] bg-[#db4444] text-white" : "border-[#bfbfbf] text-black"}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 flex gap-4">
            <div className="flex h-11 overflow-hidden rounded-[4px] border border-[#7d8184]">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="w-10 text-lg hover:bg-[#f5f5f5]"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="grid w-10 place-items-center border-x border-[#7d8184] text-sm font-medium">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((value) => value + 1)}
                className="w-10 bg-[#db4444] text-lg text-white"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={() => addToCart(product, quantity)}
              className="flex-1 rounded-[4px] bg-[#db4444] px-5 text-sm font-medium text-white transition hover:bg-[#bc3030]"
            >
              Buy Now
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={`${isInWishlist ? "Remove" : "Add"} ${product.name} ${isInWishlist ? "from" : "to"} wishlist`}
              className={`grid h-11 w-11 place-items-center rounded-[4px] border border-[#7d8184] ${isInWishlist ? "bg-[#db4444] text-white" : "text-black"}`}
            >
              <HeartIcon />
            </button>
          </div>
          <div className="mt-10 overflow-hidden rounded-[4px] border border-[#7d8184]">
            <div className="flex gap-4 p-4">
              <Image
                src={deliveryIcon}
                alt=""
                width={40}
                height={40}
                className="h-8 w-8 shrink-0 object-contain"
              />
              <div>
                <h2 className="text-xs font-medium text-black">
                  Free Delivery
                </h2>
                <p className="mt-1 text-[10px] text-black underline">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>
            <div className="border-t border-[#7d8184]" />
            <div className="flex gap-4 p-4">
              <Image
                src={returnIcon}
                alt=""
                width={40}
                height={40}
                className="h-8 w-8 shrink-0 object-contain"
              />
              <div>
                <h2 className="text-xs font-medium text-black">
                  Return Delivery
                </h2>
                <p className="mt-1 text-[10px] text-black">
                  Free 30 Days Delivery Returns.{" "}
                  <span className="underline">Details</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {relatedProducts.length > 0 && (
        <section className="mt-20" aria-labelledby="related-title">
          <div className="flex items-center gap-3">
            <span className="h-8 w-4 rounded-sm bg-[#db4444]" />
            <h2
              id="related-title"
              className="text-sm font-semibold text-[#db4444]"
            >
              Related Item
            </h2>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 sm:gap-x-7">
            {relatedProducts.map((item) => (
              <RelatedCard
                key={item.name}
                product={item}
                isInCart={cartItems.some(
                  (cartItem) => cartItem.name === item.name,
                )}
                isInWishlist={wishlistItems.some(
                  (wishlistItem) => wishlistItem.name === item.name,
                )}
                onAddToCart={() => addToCart(item)}
                onToggleWishlist={() => toggleWishlist(item)}
                onSelect={() => selectRelated(item)}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
