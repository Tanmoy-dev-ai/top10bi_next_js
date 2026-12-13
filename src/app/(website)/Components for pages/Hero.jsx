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
      className="container py-6 sm:py-10 lg:py-20"
      aria-labelledby="music-hero-title"
    >
      <div className="relative isolate min-h-[470px] overflow-hidden bg-black px-5 py-8 sm:min-h-[420px] sm:px-8 sm:py-10 md:min-h-[450px] md:px-10 md:py-12 lg:min-h-[500px] lg:px-14 lg:py-16">
        {/* Background Gradient */}
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,#3c3c3c_0%,#121212_30%,#000_66%)]"
          aria-hidden="true"
        />

        {/* Text Content */}
        <div className="relative z-10 max-w-[75%] sm:max-w-[48%] lg:max-w-[450px]">
          {/* Category */}
          <p className="font-poppins text-[11px] font-semibold text-[#00ff66] sm:text-xs">
            Categories
          </p>

          {/* Heading */}
          <h1
            id="music-hero-title"
            className="mt-4 font-inter text-[27px] leading-[1.15] font-semibold tracking-[0.02em] text-white sm:mt-5 sm:text-[36px] md:text-[40px] lg:text-[48px]"
          >
            Enhance Your Music Experience
          </h1>

          {/* Countdown */}
          <div
            className="mt-6 flex flex-nowrap items-center gap-2 sm:mt-7 sm:gap-3 md:gap-4 lg:gap-5"
            aria-label="Offer countdown"
          >
            {countdown.map(([label, value]) => (
              <div
                key={label}
                className="flex h-[46px] w-[46px] shrink-0 flex-col items-center justify-center rounded-full bg-white font-poppins sm:h-[58px] sm:w-[58px] md:h-[68px] md:w-[68px] lg:h-[75px] lg:w-[75px]"
              >
                {/* Countdown Number */}
                <span className="text-[15px] leading-none font-semibold text-white [-webkit-text-stroke:0.8px_#000] sm:text-[20px] md:text-[23px] lg:text-[26px]">
                  {value}
                </span>

                {/* Countdown Label */}
                <span className="mt-1 text-[7px] leading-none font-semibold text-white [-webkit-text-stroke:0.4px_#000] sm:text-[9px] md:text-[10px] lg:text-[11px]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Buy Button */}
          <a
            href="/shop"
            className="mt-7 inline-flex min-w-28 justify-center rounded-[3px] bg-[#00ff66] px-5 py-3 font-poppins text-xs font-medium text-white transition hover:bg-[#00d957] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ff66] sm:mt-8 sm:min-w-32 sm:py-3.5"
          >
            Buy Now!
          </a>
        </div>

        {/* JBL Speaker Image */}
        <Image
          src={boombox}
          alt="JBL Boombox speaker"
          priority
          className="absolute bottom-0 right-[-12%] z-0 w-[78%] max-w-[350px] object-contain sm:bottom-0 sm:right-[-5%] sm:w-[65%] sm:max-w-[430px] md:right-[-3%] md:w-[60%] lg:right-6 lg:top-1/2 lg:bottom-auto lg:w-[57%] lg:max-w-[470px] lg:-translate-y-1/2"
        />
      </div>
    </section>
  );
};

export default Hero;
