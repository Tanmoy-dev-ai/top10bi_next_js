import Image from "next/image";

import appleLogo from "@assets/Apple_gray_logo1.png";
import mobileImage from "@assets/Mobile.png";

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

const Banner = () => {
  return (
    <section className="container" aria-label="Featured promotion">
      {/* Desktop Layout */}
      <div className="hidden lg:flex gap-11">
        {/* Desktop Sidebar */}
        <aside className="w-44 shrink-0 border-r border-black/20 pt-10 pr-7">
          <nav aria-label="Desktop categories">
            <ul className="space-y-4 font-poppins text-[11px] text-black">
              {categories.map((category, index) => (
                <li key={category}>
                  <a
                    href={`/${category.toLowerCase().replaceAll(" ", "-")}`}
                    className="flex items-center justify-between hover:text-[#DB4444] transition-colors"
                  >
                    {category}

                    {index < 2 && (
                      <svg
                        className="h-3 w-3"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="m4.5 2.5 3 3-3 3"
                          stroke="currentColor"
                          strokeWidth="1.1"
                        />
                      </svg>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Desktop Banner */}
        <div className="relative mt-10 min-h-80 flex-1 overflow-hidden bg-black px-12 py-13">
          <div className="relative z-10 max-w-[20rem]">
            <div className="flex items-center gap-4">
              <Image
                src={appleLogo}
                alt="Apple"
                className="h-9 w-7 object-contain"
              />

              <p className="text-[11px] text-white">iPhone 14 Series</p>
            </div>

            <h1 className="mt-5 text-[42px] leading-tight font-semibold tracking-[0.02em] text-white">
              Up to 10% off Voucher
            </h1>

            <a
              href="/shop"
              className="mt-5 inline-flex items-center gap-2 border-b border-white pb-1 font-poppins text-xs font-medium text-white hover:text-white/75"
            >
              Shop Now
              <svg
                className="h-4 w-4"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.5 8h10m-4-4 4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </a>
          </div>

          <Image
            src={mobileImage}
            alt="Purple iPhone 14"
            className="absolute right-0 bottom-0 h-full max-w-[58%] object-contain object-right"
          />

          {/* Slider Dots */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
            {[0, 1, 2, 3, 4].map((dot) => (
              <span
                key={dot}
                className={`h-1.5 w-1.5 rounded-full ${
                  dot === 0 ? "bg-[#db4444] ring-1 ring-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Layout */}
      <div className="flex flex-col gap-5 lg:hidden">
        {/* Horizontal Category Menu */}
        <aside className="w-full border-b border-black/20 py-4">
          <nav aria-label="Mobile categories">
            <ul className="flex gap-5 overflow-x-auto whitespace-nowrap pb-2 font-poppins text-xs text-black scrollbar-hide">
              {categories.map((category) => (
                <li key={category} className="shrink-0">
                  <a
                    href={`/${category.toLowerCase().replaceAll(" ", "-")}`}
                    className="transition-colors hover:text-[#DB4444]"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Mobile & Tablet Banner */}
        <div className="relative min-h-[320px] w-full overflow-hidden bg-black px-5 py-7 sm:min-h-[380px] sm:px-9 sm:py-10">
          <div className="relative z-10 max-w-[55%]">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <Image
                src={appleLogo}
                alt="Apple"
                className="h-7 w-6 object-contain sm:h-9 sm:w-7"
              />

              <p className="text-[10px] text-white sm:text-xs">
                iPhone 14 Series
              </p>
            </div>

            <h2 className="mt-4 text-[25px] leading-tight font-semibold tracking-[0.02em] text-white sm:mt-5 sm:text-[36px]">
              Up to 10% off Voucher
            </h2>

            <a
              href="/shop"
              className="mt-5 inline-flex items-center gap-2 border-b border-white pb-1 font-poppins text-xs font-medium text-white hover:text-white/75"
            >
              Shop Now
              <svg
                className="h-4 w-4"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.5 8h10m-4-4 4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </a>
          </div>

          <Image
            src={mobileImage}
            alt="Purple iPhone 14"
            className="absolute right-0 bottom-0 h-full max-w-[48%] object-contain object-right sm:max-w-[52%]"
          />

          {/* Slider Dots */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
            {[0, 1, 2, 3, 4].map((dot) => (
              <span
                key={dot}
                className={`h-1.5 w-1.5 rounded-full ${
                  dot === 0 ? "bg-[#db4444] ring-1 ring-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
