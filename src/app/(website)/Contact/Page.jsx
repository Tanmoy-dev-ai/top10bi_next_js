"use client";

import { useState } from "react";
import Link from "next/link";

const CONTACT_EMAIL = "barasatsumi@gmail.com";

const CONTACT_FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
    <path
      d="M7.2 3.8 4.9 5.1c-.7.4-1 1.2-.8 2 1.2 5.5 5.5 9.8 11 11 .8.2 1.6-.1 2-.8l1.3-2.3a1.5 1.5 0 0 0-.3-1.8l-2-1.7a1.5 1.5 0 0 0-1.8-.1l-1.5 1c-1.5-.8-2.8-2.1-3.6-3.6l1-1.5a1.5 1.5 0 0 0-.1-1.8l-1.7-2a1.5 1.5 0 0 0-1.2-.5Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
    <rect
      x="3.5"
      y="5.5"
      width="17"
      height="13"
      rx="1.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="m4.5 7 7.5 5.8L19.5 7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Contact = () => {
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");
  const [isSending, setIsSending] = useState(false);

  const submitContactForm = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSending(true);
    setStatus("");
    setStatusType("");

    try {
      const payload = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        message: formData.get("message"),

        // Visitor's email becomes the Reply-To address.
        _replyto: formData.get("email"),

        // Email subject
        _subject: `New Website Enquiry from ${formData.get("name")}`,

        // Email template
        _template: "table",
      };

      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      // FormSubmit may return HTTP 200 even when submission fails.
      if (String(result?.success) !== "true") {
        const message = result?.message || "";

        if (/activation|activate form/i.test(message)) {
          throw new Error(
            `Your receiver email (${CONTACT_EMAIL}) needs FormSubmit activation. Please check your inbox for the latest activation email and activate the form.`,
          );
        }

        throw new Error(
          message || "Your message could not be sent. Please try again.",
        );
      }

      form.reset();

      setStatus("Thank you! Your message has been sent successfully.");
      setStatusType("success");
    } catch (error) {
      setStatus(
        error.message || "Something went wrong. Please try again later.",
      );

      setStatusType("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="container pb-16 pt-8 sm:pb-24 sm:pt-11">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-[11px] text-black/50">
        <Link href="/" className="transition hover:text-[#db4444]">
          Home
        </Link>

        <span className="mx-3">/</span>

        <span className="text-black">Contact</span>
      </nav>

      <section className="mt-10 grid gap-6 lg:mt-[58px] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-9">
        {/* Contact Information */}
        <aside className="bg-white px-8 py-11 shadow-[0_1px_13px_rgba(0,0,0,0.05)] sm:px-10 lg:min-h-[500px]">
          {/* Call Us */}
          <section>
            <div className="flex items-center gap-4">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#db4444] text-white">
                <PhoneIcon />
              </span>

              <h1 className="font-poppins text-[13px] font-medium leading-none text-black">
                Call To Us
              </h1>
            </div>

            <p className="mt-6 text-[11px] leading-[1.7] text-black">
              We are available 24/7, 7 days a week.
            </p>

            <a
              href="tel:+880161112222"
              className="mt-2 block text-[11px] text-black transition hover:text-[#db4444]"
            >
              Phone: +880161112222
            </a>
          </section>

          <div className="my-7 h-px bg-black/30" />

          {/* Write Us */}
          <section>
            <div className="flex items-center gap-4">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#db4444] text-white">
                <MailIcon />
              </span>

              <h2 className="font-poppins text-[13px] font-medium leading-none text-black">
                Write To Us
              </h2>
            </div>

            <p className="mt-6 text-[11px] leading-[1.7] text-black">
              Fill out our form and we will contact you within 24 hours.
            </p>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=barasatsumi@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block text-[11px] text-black transition hover:text-[#db4444]"
            >
              Email: {CONTACT_EMAIL}
            </a>
          </section>
        </aside>

        {/* Contact Form */}
        <form
          onSubmit={submitContactForm}
          className="bg-white p-7 shadow-[0_1px_13px_rgba(0,0,0,0.05)] sm:p-9 lg:min-h-[500px] lg:p-9"
          aria-label="Contact form"
        >
          {/* Name, Email and Phone */}
          <div className="grid gap-4 md:grid-cols-3 md:gap-3">
            <label className="sr-only" htmlFor="contact-name">
              Your Name
            </label>

            <input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="Your Name *"
              className="h-15 w-full rounded-[3px] bg-[#f5f5f5] px-4 text-sm text-black outline-none placeholder:text-black/50 focus:ring-1 focus:ring-[#db4444]"
            />

            <label className="sr-only" htmlFor="contact-email">
              Your Email
            </label>

            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="Your Email *"
              className="h-15 w-full rounded-[3px] bg-[#f5f5f5] px-4 text-sm text-black outline-none placeholder:text-black/50 focus:ring-1 focus:ring-[#db4444]"
            />

            <label className="sr-only" htmlFor="contact-phone">
              Your Phone
            </label>

            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              placeholder="Your Phone *"
              className="h-15 w-full rounded-[3px] bg-[#f5f5f5] px-4 text-sm text-black outline-none placeholder:text-black/50 focus:ring-1 focus:ring-[#db4444]"
            />
          </div>

          {/* Message */}
          <label className="sr-only" htmlFor="contact-message">
            Your Message
          </label>

          <textarea
            id="contact-message"
            name="message"
            required
            placeholder="Your Message"
            className="mt-5 h-64 w-full resize-y rounded-[3px] bg-[#f5f5f5] px-4 py-4 text-sm text-black outline-none placeholder:text-black/50 focus:ring-1 focus:ring-[#db4444]"
          />

          {/* Status and Submit */}
          <div className="mt-5 flex flex-col items-end gap-3 sm:flex-row sm:justify-between">
            <p
              role="status"
              aria-live="polite"
              className={`text-[11px] leading-snug ${
                statusType === "error" ? "text-red-600" : "text-green-700"
              }`}
            >
              {status}
            </p>

            <button
              type="submit"
              disabled={isSending}
              className="h-16 min-w-[205px] rounded-[3px] bg-[#db4444] px-8 text-sm font-medium text-white transition hover:bg-[#bd3030] disabled:cursor-wait disabled:opacity-70"
            >
              {isSending ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default Contact;
