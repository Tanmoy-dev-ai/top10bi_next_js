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
      <div className="relative isolate min-h-[300px] overflow-hidden bg-black px-3 py-7 sm:min-h-[360px] sm:px-7 sm:py-10 md:min-h-[420px] md:px-9 lg:min-h-[500px] lg:px-14 lg:py-16">
        {/* Background Gradient */}
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,#3c3c3c_0%,#121212_30%,#000_66%)]"
          aria-hidden="true"
        />

        {/* Text Content */}
        <div className="relative z-10 w-[59%] sm:w-[55%] lg:w-[450px]">
          {/* Category */}
          <p className="font-poppins text-[9px] font-semibold text-[#00ff66] sm:text-[11px] lg:text-xs">
            Categories
          </p>

          {/* Heading */}
          <h1
            id="music-hero-title"
            className="mt-3 font-inter text-[19px] leading-[1.2] font-semibold tracking-normal text-white min-[400px]:text-[22px] sm:mt-4 sm:text-[29px] md:text-[36px] lg:mt-5 lg:text-[48px] lg:tracking-[0.04em]"
          >
            Enhance Your Music Experience
          </h1>

          {/* Countdown */}
          <div
            className="mt-4 flex flex-nowrap items-center gap-1 min-[400px]:gap-1.5 sm:mt-6 sm:gap-2 md:gap-3 lg:mt-7 lg:gap-5"
            aria-label="Offer countdown"
          >
            {countdown.map(([label, value]) => (
              <div
                key={label}
                className="flex h-[34px] w-[34px] shrink-0 flex-col items-center justify-center rounded-full bg-white font-poppins min-[400px]:h-[39px] min-[400px]:w-[39px] sm:h-[52px] sm:w-[52px] md:h-[62px] md:w-[62px] lg:h-[75px] lg:w-[75px]"
              >
                <span className="text-[11px] leading-none font-semibold text-white [-webkit-text-stroke:0.6px_#000] min-[400px]:text-[13px] sm:text-[18px] md:text-[21px] lg:text-[26px]">
                  {value}
                </span>

                <span className="mt-1 text-[5px] leading-none font-semibold text-white [-webkit-text-stroke:0.3px_#000] min-[400px]:text-[6px] sm:text-[8px] md:text-[9px] lg:text-[11px]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Buy Button */}
          <a
            href="/shop"
            className="mt-5 inline-flex min-w-[85px] justify-center rounded-[3px] bg-[#00ff66] px-3 py-2 font-poppins text-[10px] font-medium text-white transition hover:bg-[#00d957] sm:mt-6 sm:min-w-28 sm:px-5 sm:py-3 sm:text-xs lg:mt-8 lg:min-w-32 lg:py-3.5"
          >
            Buy Now!
          </a>
        </div>

        {/* JBL Speaker Image */}
        <Image
          src={boombox}
          alt="JBL Boombox speaker"
          priority
          className="absolute right-0 top-1/2 z-0 w-[43%] max-w-[190px] -translate-y-1/2 object-contain min-[400px]:w-[42%] sm:right-2 sm:w-[43%] sm:max-w-[280px] md:right-3 md:w-[45%] md:max-w-[340px] lg:right-6 lg:w-[57%] lg:max-w-[470px]"
        />
      </div>
    </section>
  );
};

export default Hero;
