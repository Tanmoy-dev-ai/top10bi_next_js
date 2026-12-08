import Link from "next/link";
import Image from "next/image";
import sideImage from "@assets/Side Image.png";
import cruise from "@assets/cruise.png";
import watson from "@assets/watson.png";
import smith from "@assets/smith.png";
import facebookIcon from "@assets/Icon-Facebook.png";
import instagramIcon from "@assets/icon-instagram.png";
import linkedInIcon from "@assets/Icon-Linkedin.png";
import twitterIcon from "@assets/Icon-Twitter.png";
import deliveryIcon from "@assets/icon-delivery.png";
import customerServiceIcon from "@assets/Icon-Customer service.png";
import secureIcon from "@assets/Icon-secure.png";

const statistics = [
  { value: "10.5k", label: "Sallers active our site", icon: "shop" },
  { value: "33k", label: "Monthly Product Sale", icon: "money" },
  { value: "45.5k", label: "Customer active in our site", icon: "bag" },
  { value: "25k", label: "Annual gross sale in our site", icon: "cash" },
];

const team = [
  {
    name: "Tom Cruise",
    role: "Founder & Chairman",
    image: cruise,
    imageClass: "object-[center_18%]",
  },
  {
    name: "Emma Watson",
    role: "Managing Director",
    image: watson,
    imageClass: "object-[center_10%]",
  },
  {
    name: "Will Smith",
    role: "Product Designer",
    image: smith,
    imageClass: "object-[center_12%]",
  },
];

const StatIcon = ({ name }) => {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  if (name === "shop")
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6">
        <path {...common} d="M5 12h22v15H5zM3.5 7h25l-2 5H5.5zM11 7V4h10v3" />
      </svg>
    );
  if (name === "money")
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6">
        <circle {...common} cx="16" cy="16" r="11" />
        <path
          {...common}
          d="M18.9 12.9c-.6-.8-1.6-1.2-2.8-1.2-1.8 0-3 .9-3 2.2 0 3.5 6 1.6 6 4.7 0 1.4-1.2 2.3-3.1 2.3-1.4 0-2.6-.5-3.3-1.4M16 9.6v12.8"
        />
      </svg>
    );
  if (name === "bag")
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6">
        <path {...common} d="M7 10h18l-1.3 17H8.3zM12 11V8a4 4 0 0 1 8 0v3" />
      </svg>
    );
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6">
      <circle {...common} cx="16" cy="16" r="11" />
      <path
        {...common}
        d="M17.8 11.7c-.5-.6-1.3-1-2.4-1-1.6 0-2.7.8-2.7 2 0 3.2 5.6 1.5 5.6 4.4 0 1.3-1.1 2.2-2.9 2.2-1.3 0-2.4-.5-3-1.3M15.5 8.9v12.6"
      />
    </svg>
  );
};

const SocialLinks = () => (
  <div className="mt-2 flex items-center gap-3">
    <a href="#twitter" aria-label="Twitter">
      <Image src={twitterIcon} alt="" className="h-[17px] w-[17px]" />
    </a>
    <a href="#instagram" aria-label="Instagram">
      <Image src={instagramIcon} alt="" className="h-[17px] w-[17px]" />
    </a>
    <a href="#linkedin" aria-label="LinkedIn">
      <Image src={linkedInIcon} alt="" className="h-[17px] w-[17px]" />
    </a>
    <a href="#facebook" aria-label="Facebook">
      <Image src={facebookIcon} alt="" className="h-[17px] w-[17px]" />
    </a>
  </div>
);

const Aboutus = () => (
  <main>
    <div className="container pt-8 sm:pt-11">
      <nav aria-label="Breadcrumb" className="text-[11px] text-black/50">
        <Link href="/" className="transition hover:text-[#db4444]">
          Home
        </Link>
        <span className="mx-3">/</span>
        <span className="text-black">About</span>
      </nav>

      <section className="mt-12 grid items-center gap-9 lg:mt-[86px] lg:grid-cols-[0.92fr_1.08fr] lg:gap-[62px]">
        <div className="max-w-[410px]">
          <h1 className="font-inter text-[36px] font-semibold leading-tight tracking-[0.04em] text-black sm:text-[46px]">
            Our Story
          </h1>
          <p className="mt-8 text-[12px] leading-[1.65] text-black">
            Launced in 2015, Exclusive is South Asia’s premier online shopping
            marketplace with an active presence in Bangladesh. Supported by wide
            range of tailored marketing, data and service solutions, Exclusive
            has 10,500 sallers and 300 brands and serves 3 million customers
            across the region.
          </p>
          <p className="mt-5 text-[12px] leading-[1.65] text-black">
            Exclusive has more than 1 Million products to offer, growing at a
            very fast. Exclusive offers a diverse assortment in categories
            ranging from consumer.
          </p>
        </div>
        <div className="overflow-hidden bg-[#eb7192] lg:-mr-[calc((100vw-min(100vw,73.5rem))/2)]">
          <Image
            src={sideImage}
            alt="Two friends enjoying a shopping trip"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      <section
        aria-label="Company statistics"
        className="mt-14 grid grid-cols-1 gap-4 min-[440px]:grid-cols-2 lg:mt-[118px] lg:grid-cols-4 lg:gap-[26px]"
      >
        {statistics.map(({ value, label, icon }) => (
          <article
            key={label}
            className="group flex min-h-[190px] flex-col items-center justify-center border border-black/20 bg-white px-4 text-center transition-colors duration-200 hover:border-black hover:bg-black hover:text-white"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full border-[7px] border-[#c1c1c1] bg-black text-white transition-colors duration-200 group-hover:border-[#6e6e6e] group-hover:bg-white group-hover:text-black">
              <StatIcon name={icon} />
            </span>
            <p className="mt-5 font-inter text-[27px] font-bold leading-none text-black transition-colors duration-200 group-hover:text-white">
              {value}
            </p>
            <p className="mt-3 text-[11px] leading-none text-black transition-colors duration-200 group-hover:text-white">
              {label}
            </p>
          </article>
        ))}
      </section>

      <section aria-label="Leadership team" className="mt-20 lg:mt-[116px]">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
          {team.map(({ name, role, image, imageClass }, index) => (
            <article key={name}>
              <div className="relative flex h-[360px] w-full items-center justify-center overflow-hidden bg-[#f5f5f5] sm:h-[390px] lg:h-[430px]">
                <Image
                  src={image}
                  alt={name}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className={`object-contain object-top ${
                    index === 2 ? "scale-[1.50] origin-top" : ""
                  } ${imageClass || ""}`}
                />
              </div>

              <h2 className="mt-6 font-inter text-[26px] font-medium leading-none tracking-[0.04em] text-black">
                {name}
              </h2>
              <p className="mt-2 text-[12px] leading-none text-black">{role}</p>
              <SocialLinks />
            </article>
          ))}
        </div>
        <div
          className="mt-10 flex justify-center gap-2"
          aria-label="Team carousel indicators"
        >
          <span className="h-2 w-2 rounded-full bg-black/30" />
          <span className="h-3 w-3 rounded-full border-2 border-white bg-[#db4444] shadow-[0_0_0_1px_#db4444]" />
          <span className="h-2 w-2 rounded-full bg-black/30" />
          <span className="h-2 w-2 rounded-full bg-black/30" />
          <span className="h-2 w-2 rounded-full bg-black/30" />
        </div>
      </section>

      <section
        aria-label="Shopping benefits"
        className="mx-auto mt-20 grid max-w-[930px] gap-10 pb-2 text-center sm:grid-cols-3 sm:gap-6 lg:mt-[128px]"
      >
        {[
          [
            deliveryIcon,
            "FREE AND FAST DELIVERY",
            "Free delivery for all orders over $140",
          ],
          [
            customerServiceIcon,
            "24/7 CUSTOMER SERVICE",
            "Friendly 24/7 customer support",
          ],
          [
            secureIcon,
            "MONEY BACK GUARANTEE",
            "We return money within 30 days",
          ],
        ].map(([icon, title, text]) => (
          <article key={title} className="flex flex-col items-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-[#2f2e30] transition-colors duration-200 hover:bg-black">
              <Image src={icon} alt="" className="h-10 w-10" />
            </span>
            <h2 className="mt-6 text-[14px] font-semibold leading-none text-black">
              {title}
            </h2>
            <p className="mt-3 text-[11px] leading-none text-black">{text}</p>
          </article>
        ))}
      </section>
    </div>
  </main>
);

export default Aboutus;
