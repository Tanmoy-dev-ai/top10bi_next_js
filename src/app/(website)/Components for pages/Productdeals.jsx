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
      className="container pt-10 pb-14 sm:pt-20 sm:pb-24"
      aria-labelledby="flash-sales-title"
    >
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
        <div>
          <div className="flex items-center gap-3">
            <span
              className="h-10 w-5 rounded-sm bg-[#db4444]"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold text-[#db4444]">
              Today&apos;s
            </span>
          </div>
          <div className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-5 sm:gap-x-12 md:gap-x-20">
            <h2
              id="flash-sales-title"
              className="font-inter text-[24px] leading-tight font-semibold tracking-[0.04em] text-black sm:text-[34px] sm:leading-none"
            >
              Flash Sales
            </h2>
            <div
              className="flex items-end gap-1.5 sm:gap-3"
              aria-label="Sale ends in 3 days, 23 hours, 19 minutes and 56 seconds"
            >
              {[
                ["Days", "03"],
                ["Hours", "23"],
                ["Minutes", "19"],
                ["Seconds", "56"],
              ].map(([label, value], index) => (
                <div key={label} className="flex items-end gap-2 sm:gap-3">
                  {index > 0 && (
                    <span className="mb-0.5 text-xl font-bold leading-none text-[#e07575]">
                      :
                    </span>
                  )}
                  <div className="min-w-10 sm:min-w-0">
                    <span className="block text-[9px] font-medium text-black">
                      {label}
                    </span>
                    <span className="font-inter block text-[22px] leading-7 font-bold tracking-[0.04em] text-black sm:text-[26px]">
                      {value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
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
          <Productdealscard key={product.name} product={product} />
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

export default Productdeals;
