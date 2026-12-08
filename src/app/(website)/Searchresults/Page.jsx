import Link from "next/link";
import { products } from "@/app/(website)/Data/Products";
import Shopcard from "@/app/(website)/Section for page component/ShopCard";

const SearchResults = async ({ searchParams }) => {
  const params = await searchParams;

  const query = (params?.q || "").trim();
  const normalizedQuery = query.toLowerCase();

  const results = normalizedQuery
    ? products.filter((product) =>
        product.name.toLowerCase().includes(normalizedQuery),
      )
    : [];

  if (!results.length) {
    return (
      <main className="container flex min-h-[calc(100vh-170px)] flex-col pt-8 pb-16 sm:pt-12 sm:pb-24">
        <nav aria-label="Breadcrumb" className="text-xs text-[#7d8184]">
          <Link href="/" className="transition hover:text-[#db4444]">
            Home
          </Link>

          <span className="mx-3">/</span>

          <span className="text-black">Search</span>
        </nav>

        <section
          className="flex flex-1 flex-col items-center justify-center py-16 text-center sm:py-24"
          aria-labelledby="not-found-title"
        >
          <h1
            id="not-found-title"
            className="font-inter text-5xl font-medium tracking-[0.04em] text-black sm:text-7xl"
          >
            404 Not Found
          </h1>

          <p className="mt-5 font-poppins text-xs text-black">
            Your searched product was not found. You may go home page.
          </p>

          <Link
            href="/"
            className="mt-10 inline-flex rounded-[4px] bg-[#db4444] px-8 py-3.5 font-poppins text-xs font-medium text-white transition hover:bg-[#bc3030]"
          >
            Back to home page
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="container pb-16 pt-8 sm:pb-24 sm:pt-12">
      <nav aria-label="Breadcrumb" className="text-xs text-[#7d8184]">
        <Link href="/" className="transition hover:text-[#db4444]">
          Home
        </Link>

        <span className="mx-3">/</span>

        <span className="text-black">Search</span>
      </nav>

      <section className="mt-10" aria-labelledby="search-results-title">
        <p className="font-poppins text-xs text-[#7d8184]">
          Search results for
        </p>

        <h1
          id="search-results-title"
          className="mt-2 font-inter text-2xl font-semibold text-black sm:text-3xl"
        >
          &ldquo;{query}&rdquo;
        </h1>

        <p className="mt-3 text-xs text-[#7d8184]">
          {results.length} product
          {results.length === 1 ? "" : "s"} found
        </p>

        <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-9 min-[430px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {results.map((product) => (
            <Shopcard key={product.name} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default SearchResults;
