import Image from "next/image";

import playstation from "@assets/Playstation.png";
import womensCollection from "@assets/attractive-woman-wearing-hat-posing-black-background 1.png";
import speakers from "@assets/Speakers.png";
import perfume from "@assets/Perfume.png";

const arrivalItems = [
  {
    title: "PlayStation 5",
    description: "Black and White version of the PS5 coming out on sale.",
    image: playstation,
    imageAlt: "Black and white PlayStation 5 consoles",
    className: "lg:row-span-2 min-h-[330px] sm:min-h-[460px]",
    imageClassName:
      "bottom-0 right-0 h-[82%] w-full object-contain object-bottom",
  },
  {
    title: "Women's Collections",
    description: "Featured woman collections that give you another vibe.",
    image: womensCollection,
    imageAlt: "Woman in a black hat",
    className: "min-h-[230px] sm:min-h-[270px]",
    imageClassName: "right-0 top-0 h-full w-[60%] object-cover object-top",
  },
  {
    title: "Speakers",
    description: "Amazon wireless speakers",
    image: speakers,
    imageAlt: "Amazon wireless speakers",
    className: "min-h-[230px]",
    imageClassName: "right-0 top-0 h-full w-full object-contain p-5",
  },
  {
    title: "Perfume",
    description: "GUCCI INTENSE OUD EDP",
    image: perfume,
    imageAlt: "Gucci Intense Oud perfume",
    className: "min-h-[230px]",
    imageClassName: "right-0 top-0 h-full w-full object-contain p-5",
  },
];

const ArrivalCard = ({ item }) => (
  <article
    className={`group relative isolate overflow-hidden rounded-[4px] bg-black ${item.className}`}
  >
    <div
      className="absolute inset-0 bg-[radial-gradient(circle_at_65%_45%,#303030_0%,#151515_46%,#000_100%)]"
      aria-hidden="true"
    />

    <Image
      src={item.image}
      alt={item.imageAlt}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
      className={`z-0 ${item.imageClassName}`}
    />

    <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black via-black/65 to-transparent px-5 pt-16 pb-5 sm:px-6 sm:pb-6">
      <h3 className="font-inter text-[20px] leading-none font-semibold tracking-[0.02em] text-white">
        {item.title}
      </h3>

      <p className="mt-2 max-w-[220px] text-[11px] leading-[1.45] text-white">
        {item.description}
      </p>

      <a
        href="/shop"
        className="mt-3 inline-flex border-b border-white pb-0.5 text-xs font-medium text-white transition group-hover:text-white/70 group-hover:border-white/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        Shop Now
      </a>
    </div>
  </article>
);

const Arrival = () => {
  return (
    <section
      className="container pt-4 pb-16 sm:pt-8 sm:pb-24"
      aria-labelledby="new-arrival-title"
    >
      <div className="text-center">
        <div className="inline-flex items-center gap-3">
          <span
            className="h-10 w-5 rounded-sm bg-[#db4444]"
            aria-hidden="true"
          />

          <span className="text-xs font-semibold text-[#db4444]">Featured</span>
        </div>

        <h2
          id="new-arrival-title"
          className="mt-5 font-inter text-[28px] leading-none font-semibold tracking-[0.04em] text-black sm:text-[34px]"
        >
          New Arrival
        </h2>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-2 lg:grid-rows-2">
        <ArrivalCard item={arrivalItems[0]} />

        <ArrivalCard item={arrivalItems[1]} />

        <div className="grid gap-4 sm:grid-cols-2">
          {arrivalItems.slice(2).map((item) => (
            <ArrivalCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Arrival;
