import { CalendarDays, Send } from "lucide-react";
import {
  BookingLink,
  SiteFrame,
  telegram,
} from "@/components/site-chrome";
import { ContactForm } from "./contact-form";

const contactCards = [
  ["Phone", "(929) 294-6691", "Call now →", "tel:+19292946691"],
  [
    "Email",
    "info@graciousmarketing.com",
    "Send email →",
    "mailto:info@graciousmarketing.com",
  ],
  ["Telegram", "@samdoomra", "Open Telegram →", telegram],
];
const questions = [
  ["How Quickly Do You Reply?", "A response-time promise is pending confirmation. Please use the form or call for the quickest response."],
  [
    "Do You Work With Agencies?",
    "Yes, white label Checkout Champ engagements for agencies serving DTC and info product clients are welcome.",
  ],
  [
    "Do You Sign NDAs?",
    "Standard mutual NDAs are fine and often expected before sharing funnel details, Konnektive access or Shopify data.",
  ],
  [
    "What Information Helps Most?",
    "The offer, the traffic source, current funnel if any, Checkout Champ or Konnektive access, and what you are trying to fix or ship.",
  ],
];

export default function ContactPage() {
  return (
    <SiteFrame>
      <main className="inner-page contact-page">
        <section className="contact-hero inner-hero">
          <div className="inner-hero-copy">
            <span className="eyebrow">Contact</span>
            <h1>
              Hire A <em>Checkout Champ</em>
              <br />
              Developer
            </h1>
            <p>
              Call, email, book a 15-minute call, or send a short project
              brief. Telegram remains available as a secondary option.
            </p>
          </div>
        </section>
        <section className="contact-intake inner-section">
          <div className="direct-lines">
            <span className="label">Direct Lines</span>
            <h2>No assistants. No ticket queue.</h2>
            <p className="direct-lines-copy">
              Every message reaches the team directly. Use the form for a
              considered brief or choose the fastest route for a quick question.
            </p>
            <div className="contact-cards">
              <BookingLink className="contact-card">
                <span className="contact-icon">
                  <CalendarDays size={18} aria-hidden="true" />
                </span>
                <div>
                  <strong>Book a call</strong>
                  <p>Book a 15-minute call</p>
                </div>
                <span className="contact-action" aria-hidden="true">
                  ↗
                </span>
              </BookingLink>
              {contactCards.map(([title, detail, action, href]) => (
                <a
                  className="contact-card"
                  href={href}
                  target={title === "Telegram" ? "_blank" : undefined}
                  rel={title === "Telegram" ? "noreferrer" : undefined}
                  key={title}
                >
                  <span className="contact-icon">
                    {title === "Telegram" ? (
                      <Send size={18} aria-hidden="true" />
                    ) : title === "Email" ? (
                      "✉"
                    ) : (
                      "☎"
                    )}
                  </span>
                  <div>
                    <strong>{title}</strong>
                    <p>{detail}</p>
                  </div>
                  <span className="contact-action">↗</span>
                </a>
              ))}
            </div>
            <div className="response-notes">
              <div className="response-card">
                <span className="contact-note-icon">◷</span>
                <div>
                  <strong>Response time</strong>
                  <p>Promise pending confirmation.</p>
                </div>
              </div>
              <div className="response-card">
                <span className="contact-note-icon">♧</span>
                <div>
                  <strong>Office location</strong>
                  <p>477 Madison Avenue, 6th Floor, New York, NY 10022.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-brief-panel">
            <div className="contact-form-intro section-intro">
              <div className="brief-heading-row">
                <div>
                  <span className="label">Project Brief</span>
                  <h2>Give us the useful context.</h2>
                </div>
                <span className="secure-brief">● &nbsp; Secure brief</span>
              </div>
              <p>
                The more specific the brief, the more useful our first reply.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
        <section className="inner-section before-write">
          <div className="section-intro">
            <span className="label">Before You Write</span>
            <h2>A Few Helpful Answers</h2>
          </div>
          <div className="questions-grid">
            {questions.map(([title, text]) => (
              <article key={title}>
                <span className="question-dot">+</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
