"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

type FormState = "idle" | "sending" | "success" | "unavailable" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormState>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.status === 503) {
        setStatus("unavailable");
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to send message");
      }

      form.reset();
      window.dataLayer?.push({
        event: "form_submission",
        form_name: "checkout_champ_contact",
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="contact-form-success" role="status" aria-live="polite">
        <h3>Thank you!</h3>
        <p>Your message has been received.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-fields">
        <label>
          Name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Company <span>(optional)</span>
          <input name="company" type="text" autoComplete="organization" />
        </label>
        <label className="form-wide">
          Phone
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className="form-message">
          Message
          <textarea
            name="message"
            rows={5}
            placeholder="What are you trying to build or fix?"
            required
          />
        </label>
      </div>
      <div className="form-footer">
        <button
          className="button primary"
          type="submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? (
            <>
              <LoaderCircle
                className="form-spinner"
                size={17}
                aria-hidden="true"
              />
              Sending...
            </>
          ) : (
            <>
              Send project brief <ArrowUpRight size={17} aria-hidden="true" />
            </>
          )}
        </button>
        <p aria-live="polite" className={`form-status form-status-${status}`}>
          {status === "unavailable" && (
            <>
              The form is temporarily unavailable. Please{" "}
              <a href="mailto:info@graciousmarketing.com">email us</a> or use
              Telegram.
            </>
          )}
          {status === "error" &&
            "Something went wrong. Please try again or use Telegram."}
        </p>
      </div>
      <p className="form-reassurance">
        By submitting this form, you agree that Gracious Marketing may use
        the information provided to respond to your inquiry.{" "}
        <a
          href="https://www.graciousmarketing.com/privacy-policy/"
          target="_blank"
          rel="noreferrer"
        >
          Privacy Policy
        </a>
      </p>
    </form>
  );
}
