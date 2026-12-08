import Image from "next/image";
import Categoryproductscard from "@/app/(website)/Section for page component/Categoryproductscard";

import cellPhone from "@assets/Category-CellPhone.png";
import computer from "@assets/Category-Computer.png";
import smartWatch from "@assets/Category-SmartWatch.png";
import camera from "@assets/Category-Camera.png";
import headphone from "@assets/Category-Headphone.png";
import gamepad from "@assets/Category-Gamepad.png";

// Category Data
const categories = [
  { name: "Phones", image: cellPhone },
  { name: "Computers", image: computer },
  { name: "SmartWatch", image: smartWatch },
  { name: "Camera", image: camera },
  { name: "HeadPhones", image: headphone },
  { name: "Gaming", image: gamepad },
];

// Arrow Icon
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

const Categoryproducts = () => {
  return (
    <section className="w-full bg-[#f5f5f5]">
      {/* Container Start */}
      <div
        className="container border-y border-[#e5e5e5] py-12 sm:py-16"
        aria-labelledby="browse-category-title"
      >
        {/* Section Heading */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span
                className="h-10 w-5 rounded-sm bg-[#db4444]"
                aria-hidden="true"
              />

              <span className="text-xs font-semibold text-[#db4444]">
                Categories
              </span>
            </div>

            <h2
              id="browse-category-title"
              className="mt-5 font-inter text-[28px] leading-none font-semibold tracking-[0.04em] text-black sm:text-[34px]"
            >
              Browse By Category
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button
              type="button"
              aria-label="Previous categories"
              className="grid h-10 w-10 place-items-center rounded-full bg-white transition hover:bg-black hover:text-white"
            >
              <ArrowIcon direction="left" />
            </button>

            <button
              type="button"
              aria-label="Next categories"
              className="grid h-10 w-10 place-items-center rounded-full bg-white transition hover:bg-black hover:text-white"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        </div>

        {/* Category Cards */}
        <div className="mt-10 grid grid-cols-2 gap-3 min-[440px]:grid-cols-3 sm:grid-cols-4 sm:gap-5 lg:grid-cols-6">
          {categories.map((category) => (
            <Categoryproductscard key={category.name} category={category} />
          ))}
        </div>
      </div>
      {/* Container End */}
    </section>
  );
};

export default Categoryproducts;
