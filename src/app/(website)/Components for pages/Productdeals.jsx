import Productdealscard from "../Section for page component/Productdealscard";

import gamepad from "@assets/Gamepad.png";
import keyboard from "@assets/Keyboard.png";
import monitor from "@assets/Monitor.png";
import chair from "@assets/Chair.png";

const products = [
  {
    name: "Havic HV-G92 Gamepad",
    price: 120,
    oldPrice: 160,
    rating: 5,
    reviews: 88,
    image: gamepad,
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
    name: "S-Series Comfort Chair",
    price: 375,
    oldPrice: 400,
    rating: 4.5,
    reviews: 99,
    image: chair,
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

const Productdeals = () => {
  return (
    <section
      className="container pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-20 lg:pb-24"
      aria-labelledby="flash-sales-title"
    >
      {/* Section Heading */}
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
        <div className="w-full">
          {/* Today's Label */}
          <div className="flex items-center gap-3">
            <span
              className="h-8 w-4 rounded-sm bg-[#db4444] sm:h-10 sm:w-5"
              aria-hidden="true"
            />

            <span className="text-[11px] font-semibold text-[#db4444] sm:text-xs">
              Today&apos;s
            </span>
          </div>

          {/* Title and Countdown */}
          <div className="mt-4 flex flex-col items-start gap-4 min-[380px]:flex-row min-[380px]:items-end min-[380px]:gap-3 sm:mt-5 sm:gap-6 md:gap-10 lg:gap-20">
            <h2
              id="flash-sales-title"
              className="font-inter text-[23px] leading-tight font-semibold tracking-[0.02em] text-black sm:text-[30px] md:text-[34px]"
            >
              Flash Sales
            </h2>

            {/* Countdown */}
            <div
              className="flex items-end gap-1.5 sm:gap-2.5 md:gap-3"
              aria-label="Sale ends in 3 days, 23 hours, 19 minutes and 56 seconds"
            >
              {[
                ["Days", "03"],
                ["Hours", "23"],
                ["Minutes", "19"],
                ["Seconds", "56"],
              ].map(([label, value], index) => (
                <div
                  key={label}
                  className="flex items-end gap-1.5 sm:gap-2 md:gap-3"
                >
                  {index > 0 && (
                    <span className="mb-0.5 text-lg font-bold leading-none text-[#e07575] sm:text-xl">
                      :
                    </span>
                  )}

                  <div className="min-w-[34px] sm:min-w-0">
                    <span className="block text-[8px] font-medium text-black sm:text-[9px]">
                      {label}
                    </span>

                    <span className="font-inter block text-[20px] leading-6 font-bold tracking-[0.02em] text-black sm:text-[24px] md:text-[26px]">
                      {value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="flex shrink-0 gap-2 self-end sm:self-auto">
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
          <Productdealscard key={product.name} product={product} />
        ))}
      </div>

      {/* View All Products */}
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

export default Productdeals;
