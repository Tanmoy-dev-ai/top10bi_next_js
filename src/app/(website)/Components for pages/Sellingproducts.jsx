import Sellingproductscard from "@/app/(website)/Section for page component/Sellingproductscard";
import { products } from "@/app/(website)/Data/Products";

export default function Sellingproducts() {
  return (
    <section
      className="container border-t border-[#e5e5e5] py-10 sm:py-20"
      aria-labelledby="best-selling-title"
    >
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
        <div>
          <div className="flex items-center gap-3">
            <span
              className="h-10 w-5 rounded-sm bg-[#db4444]"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold text-[#db4444]">
              This Month
            </span>
          </div>
          <h2
            id="best-selling-title"
            className="mt-5 max-w-[18rem] font-inter text-[24px] font-semibold leading-tight tracking-[0.04em] text-black sm:max-w-none sm:text-[34px] sm:leading-none"
          >
            Best Selling Products
          </h2>
        </div>
        <a
          href="/products"
          className="inline-flex w-full shrink-0 justify-center rounded-[4px] bg-[#db4444] px-7 py-3.5 text-xs font-medium text-white transition hover:bg-[#bc3030] sm:w-auto"
        >
          View All
        </a>
      </div>
      <div className="mt-7 grid grid-cols-1 gap-4 min-[430px]:grid-cols-2 min-[430px]:gap-5 sm:mt-9 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {products.slice(4, 8).map((product) => (
          <Sellingproductscard key={product.name} product={product} />
        ))}
      </div>
    </section>
  );
}
