import Image from "next/image";
import boombox from "@assets/JBL_BOOMBOX_2_HERO_020_x1 (1) 1.png";

const Hero = () => {
  const countdown = [
    ["Hours", "23"],
    ["Days", "05"],
    ["Minutes", "59"],
    ["Seconds", "35"],
  ];

  return (
    <section
      className="container py-14 sm:py-20"
      aria-labelledby="music-hero-title"
    >
      <div className="relative isolate min-h-[360px] overflow-hidden bg-black px-7 py-10 sm:min-h-[420px] sm:px-12 sm:py-14 lg:min-h-[500px] lg:px-14 lg:py-16">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,#3c3c3c_0%,#121212_30%,#000_66%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[250px] sm:max-w-[320px]">
          <p className="font-poppins text-xs font-semibold text-[#00ff66]">
            Categories
          </p>
          <h1
            id="music-hero-title"
            className=" max w-[450px] mt-5 font-inter text-[32px] leading-[1.15] font-semibold tracking-[0.04em] text-white sm:text-[42px] lg:text-[48px]"
          >
            Enhance Your Music Experience
          </h1>

          <div
            className="mt-7 flex flex-nowrap items-center gap-4 sm:gap-5"
            aria-label="Offer countdown"
          >
            {countdown.map(([label, value]) => (
              <div
                key={label}
                className="flex h-[65px] w-[65px] shrink-0 flex-col items-center justify-center rounded-full bg-white font-poppins sm:h-[75px] sm:w-[75px]"
              >
                {/* Countdown Number */}
                <span className="text-[23px] leading-none font-semibold text-white [-webkit-text-stroke:1px_#000] sm:text-[26px]">
                  {value}
                </span>

                {/* Countdown Label */}
                <span className="mt-1 text-[10px] leading-none font-semibold text-white [-webkit-text-stroke:0.6px_#000] sm:text-[11px]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <a
            href="/shop"
            className="mt-8 inline-flex min-w-32 justify-center rounded-[3px] bg-[#00ff66] px-6 py-3.5 font-poppins text-xs font-medium text-white transition hover:bg-[#00d957] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ff66]"
          >
            Buy Now!
          </a>
        </div>

        <Image
          src={boombox}
          alt="JBL Boombox speaker"
          className="absolute right-[-18%] top-1/2 z-0 w-[82%] max-w-[470px] -translate-y-1/2 object-contain sm:right-[-7%] sm:w-[65%] lg:right-6 lg:w-[57%]"
        />
      </div>
    </section>
  );
};

export default Hero;
