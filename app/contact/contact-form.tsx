"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";

type FormState = "idle" | "sending" | "success" | "error";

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

      if (!response.ok) {
        throw new Error("Unable to send message");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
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
          Store or funnel URL
          <input
            name="storeUrl"
            type="url"
            placeholder="https://yourstore.com"
          />
        </label>
        <label>
          What do you need?
          <select name="projectType" defaultValue="">
            <option value="" disabled>
              Select a project type
            </option>
            <option>Custom checkout build</option>
            <option>Funnel or landing page</option>
            <option>Upsell or order bump</option>
            <option>Platform integration</option>
            <option>Fix or optimization</option>
          </select>
        </label>
        <label>
          Monthly traffic or orders
          <input
            name="volume"
            type="text"
            placeholder="e.g. 50k visits / 2k orders"
          />
        </label>
        <label>
          Offer type
          <input
            name="offerType"
            type="text"
            placeholder="Supplements, coaching, SaaS..."
          />
        </label>
        <label className="form-message form-wide">
          Current stack
          <input
            name="currentStack"
            type="text"
            placeholder="Checkout Champ, Shopify, Stripe..."
          />
        </label>
        <label className="form-message">
          Tell us what you are trying to ship or fix
          <textarea
            name="message"
            rows={5}
            placeholder="What is the current funnel doing, and what should it do instead?"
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
          {status === "success" && "Thanks. Your message is on its way."}
          {status === "error" &&
            "Something went wrong. Please try again or use Telegram."}
        </p>
      </div>
      <p className="form-reassurance">
        ✓ &nbsp; No spam. Just a useful first reply.
      </p>
    </form>
  );
}
