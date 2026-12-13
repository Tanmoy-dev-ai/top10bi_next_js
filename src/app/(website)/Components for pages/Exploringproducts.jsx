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
      className="container border-t border-[#e5e5e5] pt-10 pb-14 sm:pt-20 sm:pb-24"
      aria-labelledby="explore-products-title"
    >
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
        <div>
          <div className="flex items-center gap-3">
            <span
              className="h-10 w-5 rounded-sm bg-[#db4444]"
              aria-hidden="true"
            />

            <span className="text-xs font-semibold text-[#db4444]">
              Our Products
            </span>
          </div>

          <h2
            id="explore-products-title"
            className="mt-5 max-w-[18rem] font-inter text-[24px] leading-tight font-semibold tracking-[0.04em] text-black sm:max-w-none sm:text-[34px] sm:leading-none"
          >
            Explore Our Products
          </h2>
        </div>

        <div className="hidden shrink-0 gap-2 sm:flex">
          <button
            type="button"
            aria-label="Previous products"
            className="grid h-10 w-10 place-items-center rounded-full bg-[#f5f5f5] transition hover:bg-[#db4444] hover:text-white"
          >
            <ArrowIcon direction="left" />
          </button>

          <button
            type="button"
            aria-label="Next products"
            className="grid h-10 w-10 place-items-center rounded-full bg-[#f5f5f5] transition hover:bg-[#db4444] hover:text-white"
          >
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 min-[430px]:grid-cols-2 min-[430px]:gap-5 sm:mt-9 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <Exploringproductscard key={product.name} product={product} />
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href="/products"
          className="inline-flex min-w-48 justify-center rounded-[4px] bg-[#db4444] px-7 py-3.5 text-xs font-medium text-white transition hover:bg-[#bc3030]"
        >
          View All Products
        </a>
      </div>
    </section>
  );
};

export default Exploringproducts;
