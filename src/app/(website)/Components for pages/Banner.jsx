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
      <div className="flex gap-7 lg:gap-11">
        <aside className="hidden w-44 shrink-0 border-r border-black/20 pt-7 pr-7 sm:pt-10 md:block">
          <nav aria-label="Product categories">
            <ul className="space-y-3 font-poppins text-[11px] text-black">
              {categories.map((category, index) => (
                <li key={category}>
                  <a
                    href={`/${category.toLowerCase().replaceAll(" ", "-")}`}
                    className="flex items-center justify-between hover:underline"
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

        <div className="relative mt-6 min-h-[300px] flex-1 overflow-hidden bg-black px-5 py-8 sm:mt-10 sm:min-h-80 sm:px-12 sm:py-13">
          <div className="relative z-10 max-w-[12rem] sm:max-w-[20rem]">
            <div className="flex items-center gap-4">
              <Image
                src={appleLogo}
                alt="Apple"
                className="h-9 w-7 object-contain"
              />

              <p className="text-[11px] text-white">iPhone 14 Series</p>
            </div>

            <h1 className="mt-5 text-[30px] leading-tight font-semibold tracking-[0.02em] text-white sm:text-[42px]">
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
            className="absolute right-0 bottom-0 h-full max-w-[48%] object-contain object-right sm:max-w-[58%]"
          />

          <div
            className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2"
            aria-label="Slide 1 of 5"
          >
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
