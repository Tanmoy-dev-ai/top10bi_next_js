import Sellingproductscard from "@/app/(website)/Section for page component/Sellingproductscard";
import { products } from "@/app/(website)/Data/Products";

export default function Sellingproducts() {
  return (
    <section
      className="container border-t border-[#e5e5e5] py-8 sm:py-12 lg:py-20"
      aria-labelledby="best-selling-title"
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
              This Month
            </span>
          </div>

          <h2
            id="best-selling-title"
            className="mt-4 font-inter text-[22px] leading-tight font-semibold tracking-[0.02em] text-black sm:mt-5 sm:text-[30px] md:text-[34px]"
          >
            Best Selling Products
          </h2>
        </div>

        {/* View All Button */}
        <a
          href="/products"
          className="inline-flex w-full shrink-0 justify-center rounded-[4px] bg-[#db4444] px-6 py-3 text-[11px] font-medium text-white transition hover:bg-[#bc3030] sm:w-auto sm:px-7 sm:py-3.5 sm:text-xs"
        >
          View All
        </a>
      </div>

      {/* Products Grid */}
      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-7 min-[480px]:gap-x-5 sm:mt-9 sm:gap-x-6 sm:gap-y-9 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {products.slice(4, 8).map((product) => (
          <Sellingproductscard key={product.name} product={product} />
        ))}
      </div>
    </section>
  );
}
