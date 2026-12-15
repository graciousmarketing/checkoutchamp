import {
  BarChart3,
  Code2,
  Handshake,
  Layers3,
  MessagesSquare,
  Send,
  Target,
  Users,
} from "lucide-react";
import { SiteFrame, telegram } from "@/components/site-chrome";
import { AboutHeroVisual } from "@/components/about-hero-visual";

const principles = [
  [
    "Attention To Detail",
    "Small things like button states, empty states and gateway edge cases quietly decide whether a checkout feels trustworthy.",
  ],
  [
    "Performance",
    "Fast pages beat pretty pages. LCP, script weight and third party requests are treated as design constraints.",
  ],
  [
    "Clean Architecture",
    "Funnels, campaigns and code stay understandable months later. Anyone stepping in should be able to follow the logic.",
  ],
  [
    "Reliable Communication",
    "Updates when they matter, no fake urgency and honest answers when something takes longer than expected.",
  ],
  [
    "Long Term Partnership",
    "The build is the beginning. Real wins come from iterating on the funnel for months after launch.",
  ],
];
const principleIcons = [Target, BarChart3, Layers3, MessagesSquare, Handshake];
const timelineItems = [
  {
    year: "2022",
    title: "Web Developer",
    text: "Built landing pages, Shopify theme customizations and small ecommerce integrations for New York businesses.",
    Icon: Code2,
  },
  {
    year: "2023",
    title: "Funnel Developer",
    text: "Shifted focus to conversion oriented work. Checkout pages, upsells, order bumps and pixel accurate tracking.",
    Icon: Target,
  },
  {
    year: "2024",
    title: "Checkout Champ Specialist",
    text: "Committed to Checkout Champ as the primary platform for DTC and subscription funnels.",
    Icon: Layers3,
  },
  {
    year: "2025+",
    title: "Independent Developer",
    text: "Working directly with ecommerce brands, agencies and info product teams on funnel builds and optimization.",
    Icon: Users,
  },
];

export default function AboutPage() {
  return (
    <SiteFrame>
      <main className="inner-page about-page">
        <section className="inner-hero">
          <div className="inner-hero-copy">
            <span className="eyebrow">About</span>
            <h1>
              About <em>Gracious Marketing</em>,<br />
              Checkout Champ Developer
            </h1>
            <p>
              We build inside Checkout Champ for ecommerce brands, DTC operators
              and info product businesses. Everything on this site, the copy,
              the code and the process, comes from real project work.
            </p>
            <div className="hero-actions">
              <a
                className="button primary"
                href={telegram}
                target="_blank"
                rel="noreferrer"
              >
                Chat on Telegram
              </a>
              <a className="button secondary" href="/contact">
                Contact us <span>↗</span>
              </a>
            </div>
          </div>
          <AboutHeroVisual />
        </section>
        <section className="inner-section philosophy">
          <div className="section-intro">
            <span className="label">Philosophy</span>
            <h2>How I Approach A Checkout</h2>
            <p>
              A checkout is a system, not a page. It touches inventory, CRM,
              Stripe, PayPal, analytics and customer support. That is the lens I
              build through inside Checkout Champ.
            </p>
          </div>
          <div className="principles-list">
            {principles.map(([title, text], i) => (
              <article className="principle-row" key={title}>
                <span className="principle-index">0{i + 1}</span>
                <span className="principle-icon">
                  {(() => {
                    const Icon = principleIcons[i];
                    return (
                      <Icon size={21} strokeWidth={2.2} aria-hidden="true" />
                    );
                  })()}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="principle-arrow" aria-hidden="true">
                  →
                </span>
              </article>
            ))}
          </div>
        </section>
        <section className="inner-section timeline-section">
          <div className="section-intro">
            <span className="label">Timeline</span>
            <h2>Path To Specializing In Checkout Champ</h2>
          </div>
          <div className="timeline-grid">
            {timelineItems.map(({ year, title, text, Icon }) => (
              <article key={year}>
                <div className="timeline-marker">
                  <Icon size={19} strokeWidth={2.2} aria-hidden="true" />
                </div>
                <span className="timeline-year">{year}</span>
                <div className="timeline-card">
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="timeline-rule" aria-hidden="true" />
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="cta-section about-cta">
          <div className="cta-container">
            <div className="cta-panel">
              <div className="cta-panel-content">
                <div className="cta-copy">
                  <span className="cta-eyebrow">Ready When You Are</span>
                  <h2>
                    Hire A Checkout Champ
                    <br className="cta-heading-break" /> Developer Today
                  </h2>
                  <p>
                    Tell me about the offer, the funnel and where it is stuck. I
                    will come back with a short plan for how to build or fix it
                    inside Checkout Champ.
                  </p>
                </div>
                <div className="cta-actions">
                  <a
                    className="button primary"
                    href={telegram}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Send size={17} aria-hidden="true" /> Chat on Telegram
                  </a>
                  <a className="button cta-secondary" href="/contact">
                    Use the contact form <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
