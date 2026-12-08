import Sellingproductscard from "@/app/(website)/Section for page component/Sellingproductscard";
import { products } from "@/app/(website)/Data/Products";

export default function Sellingproducts() {
  return (
    <section
      className="container border-t border-[#e5e5e5] py-14 sm:py-20"
      aria-labelledby="best-selling-title"
    >
      <div className="flex items-end justify-between gap-5">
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
            className="mt-5 font-inter text-[28px] font-semibold leading-none tracking-[0.04em] text-black sm:text-[34px]"
          >
            Best Selling Products
          </h2>
        </div>
        <a
          href="/products"
          className="inline-flex shrink-0 justify-center rounded-[4px] bg-[#db4444] px-7 py-3.5 text-xs font-medium text-white transition hover:bg-[#bc3030]"
        >
          View All
        </a>
      </div>
      <div className="mt-9 grid grid-cols-1 gap-6 min-[430px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {products.slice(4, 8).map((product) => (
          <Sellingproductscard key={product.name} product={product} />
        ))}
      </div>
    </section>
  );
}
