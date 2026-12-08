const DeliveryIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
    <path
      d="M3.5 7.5h16v14h-16zM19.5 12h5.1l3.9 4.2v5.3h-9z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path
      d="M19.5 16.2h8.9M7.7 24.7a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2ZM24.1 24.7a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z"
      stroke="currentColor"
      strokeWidth="1.7"
    />
  </svg>
);

const SupportIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
    <path
      d="M6.4 17v-1.3a9.6 9.6 0 0 1 19.2 0V17M6.4 16.2H9v7.1H7.7a1.3 1.3 0 0 1-1.3-1.3v-5.8ZM23 16.2h2.6V22a1.3 1.3 0 0 1-1.3 1.3H23v-7.1Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M23 23.3c0 2-1.6 3.6-3.6 3.6h-2.1"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

const GuaranteeIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
    <path
      d="M16 3.8 26 7.5v7.1c0 6.1-4.2 11.1-10 13.6-5.8-2.5-10-7.5-10-13.6V7.5l10-3.7Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path
      d="m11.7 15.9 2.8 2.8 5.9-6"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const benefits = [
  {
    title: "FREE AND FAST DELIVERY",
    text: "Free delivery for all orders over $140",
    Icon: DeliveryIcon,
  },
  {
    title: "24/7 CUSTOMER SERVICE",
    text: "Friendly 24/7 customer support",
    Icon: SupportIcon,
  },
  {
    title: "MONEY BACK GUARANTEE",
    text: "We return money within 30 days",
    Icon: GuaranteeIcon,
  },
];

const Engagement = () => {
  return (
    <section
      className="container pb-16 sm:pb-24"
      aria-label="Shopping benefits"
    >
      <div className="mx-auto grid max-w-[930px] gap-10 sm:grid-cols-3 sm:gap-6">
        {benefits.map(({ title, text, Icon }) => (
          <article
            key={title}
            className="flex flex-col items-center text-center"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full border-[7px] border-[#c1c1c1] bg-black text-white">
              <Icon />
            </span>

            <h3 className="mt-5 text-[13px] font-semibold leading-none text-black">
              {title}
            </h3>

            <p className="mt-2 text-[11px] leading-none text-black">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Engagement;
