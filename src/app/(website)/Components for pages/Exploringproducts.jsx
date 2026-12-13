import Exploringproductscard from "@/app/(website)/Section for page component/Exploringproductscard";

import dogFood from "@assets/Breed_dry_dog_food.png";
import camera from "@assets/DSLR_Camera.png";
import gamingLaptop from "@assets/Gaming_laptop.png";
import curology from "@assets/Curology_product.png";

const products = [
  {
    name: "Breed Dry Dog Food",
    price: 100,
    rating: 3,
    reviews: 35,
    image: dogFood,
  },
  {
    name: "CANON EOS DSLR Camera",
    price: 360,
    rating: 4,
    reviews: 95,
    image: camera,
  },
  {
    name: "ASUS FHD Gaming Laptop",
    price: 700,
    rating: 5,
    reviews: 325,
    image: gamingLaptop,
  },
  {
    name: "Curology Product Set",
    price: 500,
    rating: 4,
    reviews: 145,
    image: curology,
  },
];

const ArrowIcon = ({ direction }) => (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
    <path
      d={direction === "left" ? "m14 6-6 6 6 6" : "m10 6 6 6-6 6"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Exploringproducts = () => {
  return (
    <section
      className="container border-t border-[#e5e5e5] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-20 lg:pb-24"
      aria-labelledby="explore-products-title"
    >
      {/* Section Heading */}
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
        <div>
          <div className="flex items-center gap-3">
            <span
              className="h-8 w-4 rounded-sm bg-[#db4444] sm:h-10 sm:w-5"
              aria-hidden="true"
            />

            <span className="text-[11px] font-semibold text-[#db4444] sm:text-xs">
              Our Products
            </span>
          </div>

          <h2
            id="explore-products-title"
            className="mt-4 font-inter text-[22px] leading-tight font-semibold tracking-[0.02em] text-black sm:mt-5 sm:text-[30px] md:text-[34px]"
          >
            Explore Our Products
          </h2>
        </div>

        {/* Navigation Arrows */}
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label="Previous products"
            className="grid h-8 w-8 place-items-center rounded-full bg-[#f5f5f5] transition hover:bg-[#db4444] hover:text-white sm:h-10 sm:w-10"
          >
            <ArrowIcon direction="left" />
          </button>

          <button
            type="button"
            aria-label="Next products"
            className="grid h-8 w-8 place-items-center rounded-full bg-[#f5f5f5] transition hover:bg-[#db4444] hover:text-white sm:h-10 sm:w-10"
          >
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-7 min-[480px]:gap-x-5 sm:mt-9 sm:gap-x-6 sm:gap-y-9 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {products.map((product) => (
          <Exploringproductscard key={product.name} product={product} />
        ))}
      </div>

      {/* View All Button */}
      <div className="mt-9 text-center sm:mt-12">
        <a
          href="/products"
          className="inline-flex min-w-40 justify-center rounded-[4px] bg-[#db4444] px-6 py-3 text-[11px] font-medium text-white transition hover:bg-[#bc3030] sm:min-w-48 sm:px-7 sm:py-3.5 sm:text-xs"
        >
          View All Products
        </a>
      </div>
    </section>
  );
};

export default Exploringproducts;
