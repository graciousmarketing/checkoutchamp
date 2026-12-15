"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  bookingUrl,
  email,
  phone,
  phoneDisplay,
  SiteFrame,
  telegram,
} from "./site-chrome";
import { externalLinkProps } from "@/lib/external-link";
import { HomeHeroVisual } from "./home-hero-visual";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  CreditCard,
  ClipboardList,
  FileText,
  Gift,
  Globe2,
  LayoutTemplate,
  Mail,
  Send,
  PackagePlus,
  PanelsTopLeft,
  ReceiptText,
  Rocket,
  Settings2,
  ShoppingCart,
  Sparkles,
  Store,
  Workflow,
} from "lucide-react";

const services = [
  [
    "Checkout Pages",
    "Custom checkout pages built inside Checkout Champ, tuned for conversion rate optimization and mobile speed.",
  ],
  [
    "Landing Pages",
    "Pre sell pages, VSL pages and advertorials wired directly into the sales funnel with clean tracking.",
  ],
  [
    "Upsells & Downsells",
    "One click post purchase offers that lift average order value without breaking the customer journey.",
  ],
  [
    "Order Bumps",
    "In cart upgrades with clean styling, tested placement and Stripe and PayPal compatibility.",
  ],
  [
    "Thank You Pages",
    "Confirmation pages carrying Meta Pixel, Google Analytics and follow up offers for retention and referral.",
  ],
  [
    "Quiz Funnels",
    "Lead capture and personalization quizzes that segment buyers and route them to the right offer.",
  ],
  [
    "Payment Gateway Integration",
    "Stripe, PayPal, Braintree and processor cascading configured correctly the first time.",
  ],
  [
    "Konnektive Integration",
    "CRM sync, subscription plans, campaign level configuration and webhook logic end to end.",
  ],
  [
    "Shopify Integration",
    "Product sync, inventory, fulfillment and analytics wired cleanly between Shopify and Checkout Champ.",
  ],
];
const serviceLinks = [
  "/services#checkout-pages",
  "/services#landing-pages",
  "/services#upsells-downsells",
  "/services#order-bumps",
  "/services#thank-you-pages",
  "/services#quiz-and-lead-funnels",
  "/services#payment-gateways",
  "/services#konnektive-integration",
  "/services#shopify-integration",
];
const serviceTimelineOrder = [1, 5, 0, 3, 2, 4];
const integrationServiceOrder = [6, 7, 8];

const audiences = [
  [
    "Shopify Brands",
    "Extend Shopify with a Checkout Champ funnel that owns the post cart experience, upsells and thank you page.",
  ],
  [
    "Digital Products",
    "Ebooks, templates, memberships and courses turned into a proper sales funnel with lead capture and order bumps.",
  ],
  [
    "Subscription Businesses",
    "Recurring payments, trials, retention offers and dunning ready checkouts wired into Konnektive and Stripe.",
  ],
  [
    "Info Products & Coaching",
    "Quiz funnels, VSL landing pages and high ticket application funnels for course creators and coaches.",
  ],
  [
    "High Ticket Funnels",
    "Average order value focused checkouts with one click upsells, downsells and strategic order bumps.",
  ],
  [
    "Agencies",
    "White label Checkout Champ development for agencies serving DTC, ecommerce and info product clients.",
  ],
];

const audienceIcons: LucideIcon[] = [
  Store,
  PanelsTopLeft,
  Workflow,
  Sparkles,
  ArrowUpRight,
  Globe2,
];
const serviceIcons: LucideIcon[] = [
  LayoutTemplate,
  FileText,
  ArrowUpRight,
  PackagePlus,
  ReceiptText,
  Sparkles,
  CreditCard,
  Settings2,
  ShoppingCart,
];
const faqs = [
  [
    "Why hire a specialist Checkout Champ Developer?",
    "Checkout Champ is powerful but opinionated. A specialist knows how funnels, campaigns, upsells, Stripe, PayPal and Konnektive fit together, which saves weeks of trial and error and prevents revenue losing misconfigurations at launch.",
  ],
  [
    "Can you integrate Shopify with Checkout Champ?",
    "Yes. Product sync, inventory, fulfillment, analytics and the full post-cart journey can be wired cleanly between Shopify and Checkout Champ.",
  ],
  [
    "Do you build fully custom checkout pages?",
    "Yes. Every page is designed around your offer, mobile speed, conversion goals and the tracking your team already relies on.",
  ],
  [
    "Can you migrate an existing funnel into Checkout Champ?",
    "Yes. I can map the current flow, recreate the experience and test every payment, pixel and webhook before launch.",
  ],
  [
    "Do you handle Konnektive integration?",
    "Yes. Campaigns, subscription plans, CRM sync and webhook logic are covered end to end.",
  ],
  [
    "What does an engagement usually look like?",
    "We start with discovery and a clear scope, then build, integrate, test and optimize around real conversion data.",
  ],
  [
    "How much does a project cost and how long does it take?",
    "Package scope and starting prices are listed on this page. Timing depends on the selected package and available integrations; Arun must confirm the final schedule before work begins.",
  ],
  [
    "Do you work with NYC brands only?",
    "No. Our team is New York-based and prioritizes NYC ecommerce brands, with project availability that can extend to additional U.S. businesses.",
  ],
  [
    "Do you offer white-label work for agencies?",
    "Yes. Our white-label option is available for New York agencies that need Checkout Champ, upsell funnel, Shopify, or Konnektive development under their own brand.",
  ],
];

const processTimeline: Array<[string, string, string, LucideIcon]> = [
  [
    "01",
    "Discovery & Planning",
    "I map your offer, funnel flow and tech stack, then document page scope, integrations and tracking before writing any code.",
    ClipboardList,
  ],
  [
    "02",
    "Build & Integrate",
    "Checkout pages, upsells and CRM connections are built inside Checkout Champ with clean code. Payments, pixels and webhooks are tested end to end.",
    Settings2,
  ],
  [
    "03",
    "Launch & Optimize",
    "Go live with a rollback plan, then iterate on order bumps, upsell layouts and payment routing using real conversion data.",
    Rocket,
  ],
];

const platformLogos = [
  ["Checkout Champ", "/assets/platform-checkoutchamp.png"],
  ["Shopify", "/assets/platform-shopify.png"],
  ["Konnektive CRM", "/assets/platform-konnektive.png"],
  ["Funnelish", "/assets/platform-funnelish.webp"],
  ["Sticky.io", "/assets/platform-sticky-io.webp"],
  ["Reign", "/assets/platform-reign.webp"],
  ["GoHighLevel", "/assets/platform-gohighlevel.webp"],
];

const featuredProjects: Array<{
  name: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  links: Array<[string, string]>;
}> = [
  {
    name: "Relivex",
    title: "Checkout funnel",
    description:
      "Lander, checkout, post-purchase offers, downsell, and thank-you flow.",
    image: "/assets/relivex.webp",
    imageAlt: "ReliveX product charging case",
    links: [
      ["Lander", "https://try.relivex.com/lander/"],
      [
        "Checkout",
        "https://get.relivex.com/checkouts-d?products=46%3A1%3B12%3A1%3B5%3A1%3B10%3A1",
      ],
      ["Upsell 1", "https://get.relivex.com/offer1"],
      ["Downsell", "https://get.relivex.com/downsell-offer1"],
      ["Upsell 2", "https://get.relivex.com/offer2"],
      ["Thank you", "https://get.relivex.com/thankyou"],
    ],
  },
  {
    name: "Ultradries",
    title: "Leakproof underwear",
    description:
      "Product page, checkout, post-purchase offers, and thank-you flow.",
    image: "/assets/ultradries.webp",
    imageAlt: "Ultradries leakproof underwear set",
    links: [
      ["Product", "https://ultradries.com/products/presell-v3-us"],
      ["Checkout", "https://checkout.ultradries.com/checkout"],
      ["Upsell 1", "https://checkout.ultradries.com/offer1"],
      ["Upsell 2", "https://checkout.ultradries.com/offer2"],
      ["Thank you", "https://checkout.ultradries.com/thankyou"],
    ],
  },
  {
    name: "Nivara",
    title: "FerraVital™ Ferritin Support CC",
    description: "Product page, checkout, and thank-you flow.",
    image: "/assets/nivara.webp",
    imageAlt: "Nivara FerraVital product bottle",
    links: [
      [
        "Product",
        "https://nivara-shop.com/products/ferravital-ferritin-support-cc",
      ],
      ["Checkout", "https://secure.nivara-shop.com/checkout?products=19:1"],
      ["Thank you", "https://secure.nivara-shop.com/thankyou"],
    ],
  },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function MarketingSite() {
  const [openFaq, setOpenFaq] = useState(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const renderFaqItem = ([q, a]: string[], i: number) => (
    <motion.div
      layout
      transition={{
        layout: {
          duration: 0.24,
          ease: "easeOut",
        },
      }}
      className={"faq-item " + (openFaq === i ? "faq-open" : "")}
      key={q}
    >
      <button
        onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
        aria-expanded={openFaq === i}
      >
        <span>{q}</span>
        <b>{openFaq === i ? "−" : "+"}</b>
      </button>
      <AnimatePresence initial={false}>
        {openFaq === i && (
          <motion.p
            key="answer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.22,
              ease: "easeOut",
            }}
            style={{ overflow: "hidden" }}
          >
            {a}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
  const primaryFaqs = faqs.slice(0, 4);
  const additionalFaqs = faqs.slice(4);

  return (
    <MotionConfig reducedMotion="user">
      <SiteFrame>
        <main>
          <section id="home" className="hero">
            <div className="hero-content">
              <div className="hero-copy">
                <span className="eyebrow">
                  <i /> Available for new projects
                </span>
                <h1>
                  Checkout Champ
                  <br />
                  <em>Developer</em>
                </h1>
                <p>
                  New York-based Checkout Champ &amp; Konnektive developer for
                  NYC ecommerce brands. I build checkout pages, landing pages,
                  upsells, order bumps, Shopify integrations, and campaigns for
                  brands that need a reliable post-cart journey.
                </p>
                <p className="hero-location">
                  Serving New York · Eastern Time (ET)
                </p>
                <div className="hero-actions">
                  <a className="button primary" href={`tel:${phone}`} data-conversion="call">
                    Call {phoneDisplay}
                  </a>
                  <a
                    className="button secondary"
                    href={bookingUrl}
                    {...externalLinkProps(bookingUrl)}
                    data-conversion="booking"
                  >
                    Book a 15-minute call <Arrow />
                  </a>
                </div>
              </div>
              <HomeHeroVisual />
            </div>
          </section>

          <section className="tool-strip">
            <p>PLATFORMS AND TOOLS</p>
            <div className="tool-list" aria-label="Platform logos">
              <div className="tool-track">
                {[false, true].map((duplicate) => (
                  <ul
                    className="tool-set"
                    aria-hidden={duplicate || undefined}
                    key={duplicate ? "duplicate" : "original"}
                  >
                    {platformLogos.map(([name, src]) => (
                      <li key={name}>
                        <img src={src} alt={duplicate ? "" : name} />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </section>

          <section className="section-pad audience-section">
            <div className="section-intro">
              <span className="label">Who I Help</span>
              <h2>Built For Ecommerce Teams That Live In The Checkout</h2>
              <p>
                If your revenue depends on what happens between add to cart and
                thank you page, this is my working ground. I partner with
                founders, ops teams and agencies running serious Checkout Champ
                traffic.
              </p>
            </div>
            <div className="audience-grid">
              {audiences.map(([title, text], i) => {
                const Icon = audienceIcons[i];
                return (
                  <article className="audience-card" key={title}>
                    <span className="card-icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={2} />
                    </span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="section-pad process-section process-timeline-section">
            <div className="section-intro">
              <span className="label">Process</span>
              <h2>My Checkout Champ Development Process</h2>
              <p>
                Every engagement follows the same tight loop from discovery
                through launch and optimization. You always know what happens
                next and what you own at each step.
              </p>
            </div>
            <div className="process-timeline">
              <span className="process-rail-cap process-rail-start" />
              <span className="process-rail-cap process-rail-end" />
              {processTimeline.map(([n, t, d, Icon]) => (
                <article className="process-timeline-card" key={n}>
                  <span className="process-timeline-number">{n}</span>
                  <div className="process-timeline-content">
                    <span className="process-timeline-icon">
                      <Icon size={30} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{t}</h3>
                      <p>{d}</p>
                    </div>
                  </div>
                  <span className="process-card-arrow" aria-hidden="true" />
                </article>
              ))}
            </div>
          </section>

          <section id="services" className="services-section section-pad">
            <div className="section-intro light">
              <span className="label">Services</span>
              <h2>Checkout Champ Development Services</h2>
              <p>
                From a single checkout page to a fully integrated sales funnel
                with subscriptions, one click upsells, quiz funnels and CRM
                sync. Every service is delivered inside Checkout Champ, wired to
                your existing Shopify, Stripe and Konnektive stack.
              </p>
            </div>
            <div className="service-roadmap">
              <div className="service-roadmap-timeline">
                <ol className="service-timeline">
                  {serviceTimelineOrder.map((serviceIndex) => {
                    const [title, text] = services[serviceIndex];
                    const Icon = serviceIcons[serviceIndex];

                    return (
                      <li className="service-timeline-item" key={title}>
                        <a
                          className="service-timeline-link"
                          href={serviceLinks[serviceIndex]}
                        >
                          <span className="service-timeline-node" aria-hidden="true">
                            <Icon size={17} strokeWidth={2} />
                          </span>
                          <h3>{title}</h3>
                          <p>{text}</p>
                          <span className="learn">
                            Learn more <Arrow />
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </div>
              <span className="service-roadmap-connector" aria-hidden="true" />
              <div className="service-integration-panel">
                <div className="service-integration-intro">
                  <h3>Behind the checkout</h3>
                  <p>The integrations that run underneath every stage above.</p>
                </div>
                {integrationServiceOrder.map((serviceIndex) => {
                  const [title, text] = services[serviceIndex];
                  const Icon = serviceIcons[serviceIndex];

                  return (
                    <a
                      className="service-integration-link"
                      href={serviceLinks[serviceIndex]}
                      key={title}
                    >
                      <span className="service-integration-icon" aria-hidden="true">
                        <Icon size={19} strokeWidth={2} />
                      </span>
                      <h3>{title}</h3>
                      <p>{text}</p>
                      <span className="learn">
                        Learn more <Arrow />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="about" className="why-section dark-section section-pad">
            <div className="why-copy">
              <span className="label">Why Work With Me</span>
              <h2>A Developer Who Actually Understands Checkout Champ</h2>
              <p>
                I don&apos;t treat Checkout Champ as a landing page builder. It
                is a revenue engine. Funnels, subscription plans, offers, Stripe
                routing, Konnektive campaigns and analytics all working as one
                system. That is how I build inside it.
              </p>
              <p>
                Gracious Marketing is a New York-based team serving NYC
                ecommerce brands. Project delivery is supported by the wider
                team; team names and photos will be added once confirmed.
              </p>
              <div className="hero-actions">
                <a
                  className="button primary"
                  href={telegram}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Send size={17} aria-hidden="true" /> Chat on Telegram
                </a>
                <a className="text-link" href="#services">
                  See services <Arrow />
                </a>
              </div>
            </div>
            <ul className="why-list">
              {[
                [
                  "Real Checkout Champ Experience",
                  "Every checkout page, campaign and integration is built by someone who works inside Checkout Champ daily, not a generalist web developer.",
                ],
                [
                  "Performance First Pages",
                  "Fast load times, minimal scripts and mobile first responsive design. Speed is a conversion feature, not a nice to have.",
                ],
                [
                  "Clean Maintainable Code",
                  "HTML, CSS and JavaScript that your next developer can read. No spaghetti and no hidden assumptions.",
                ],
                [
                  "Tracking That Survives Audits",
                  "Meta Pixel, Google Analytics, Google Tag Manager and server side events configured to actually match reports.",
                ],
                [
                  "Long Term Partnership",
                  "Most clients stay on for iterations, new offers, subscription work and ongoing conversion rate optimization.",
                ],
              ].map(([t, d]) => (
                <li key={t}>
                  <span>✓</span>
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="work" className="section-pad work-section">
            <div className="section-intro">
              <span className="label">Featured Projects</span>
              <h2>Selected Checkout Champ Work</h2>
              <p>
                Explore approved product, checkout, and funnel pages from these
                ecommerce projects.
              </p>
            </div>
            <div className="projects-grid">
              {featuredProjects.map(
                (
                  { name, title, description, image, imageAlt, links },
                  i,
                ) => (
                  <motion.article
                    className="project-card will-change-transform"
                    key={name}
                    initial={{ opacity: 0, y: 36, rotateX: -9 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    whileHover={{ y: -6, scale: 1.015 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="project-art">
                      <img
                        src={image}
                        alt={imageAlt}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <ul
                      className="project-links"
                      aria-label={`${name} project links`}
                    >
                      {links.map(([label, href]) => (
                        <li key={label}>
                          <a href={href} target="_blank" rel="noreferrer">
                            {label} <Arrow />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                ),
              )}
            </div>
          </section>

          <section id="pricing" className="section-pad pricing-section">
            <div className="section-intro">
              <span className="label">Pricing</span>
              <h2>Checkout Champ Packages</h2>
              <p>
                Starting prices are pending final confirmation. No price or
                package detail is published until it is approved.
              </p>
            </div>
            <div className="pricing-grid">
              {[
                {
                  title: "Checkout page build",
                  text: "Custom Checkout Champ page with responsive design and payment setup.",
                  Icon: LayoutTemplate,
                },
                {
                  title: "Upsell / downsell funnel",
                  text: "Post-purchase offers, conditional routing, and testing configuration.",
                  Icon: PackagePlus,
                },
                {
                  title: "Shopify + Konnektive integration",
                  text: "End-to-end product, CRM, campaign, subscription, and tracking handoff.",
                  Icon: Workflow,
                },
              ].map(({ title, text, Icon }, i) => (
                <motion.article
                  className="pricing-card"
                  key={title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="pricing-card-heading">
                    <span className="pricing-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.9} />
                    </span>
                    <h3>{title}</h3>
                    <span className="pricing-leader" aria-hidden="true" />
                    <strong>Starting price: to be confirmed</strong>
                  </div>
                  <div className="pricing-card-footer">
                    <p>{text}</p>
                    <a className="pricing-link" href="#contact">
                      Request package details <Arrow />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          <section className="section-pad agency-section">
            <div className="agency-section-inner">
              <div>
                <span className="label">For Agencies</span>
                <h2>White-label for New York agencies</h2>
                <p>
                  Add specialist Checkout Champ capacity to your agency without
                  changing the client relationship or exposing our team as the
                  account-facing partner.
                </p>
              </div>
              <div className="agency-actions">
                <a
                  className="button primary"
                  href={bookingUrl}
                  {...externalLinkProps(bookingUrl)}
                  data-conversion="booking"
                >
                  Discuss a white-label project
                </a>
                <a className="text-link" href={`mailto:${email}`}>
                  Email {email}
                </a>
              </div>
            </div>
          </section>

          <section className="faq-section section-pad">
            <div className="faq-container">
              <div className="section-intro">
                <span className="label">FAQ</span>
                <h2>Checkout Champ Developer FAQ</h2>
                <p>
                  Common questions from founders and agencies before we start on
                  a Checkout Champ project. If something is not covered, message
                  us on Telegram and we will answer directly.
                </p>
              </div>
              <div className="faq-content">
                <div className="faq-list" id="faq-list">
                  {primaryFaqs.map(renderFaqItem)}
                  <AnimatePresence initial={false}>
                    {showAllFaqs && (
                      <motion.div
                        key="additional-faqs"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.36,
                          ease: "easeInOut",
                        }}
                        style={{ overflow: "hidden" }}
                      >
                        {additionalFaqs.map((faq, i) =>
                          renderFaqItem(faq, i + primaryFaqs.length),
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {faqs.length > 4 && (
                  <button
                    className="faq-toggle"
                    type="button"
                    aria-controls="faq-list"
                    aria-expanded={showAllFaqs}
                    onClick={() => {
                      setShowAllFaqs((show) => !show);
                      if (showAllFaqs && openFaq >= 4) {
                        setOpenFaq(-1);
                      }
                    }}
                  >
                    {showAllFaqs ? "Read less" : "Read more"}
                  </button>
                )}
              </div>
            </div>
          </section>

          <section id="contact" className="cta-section">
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
                      Tell me about the offer, the funnel and where it is stuck.
                      I will come back with a short plan for how to build or fix
                      it inside Checkout Champ, wired to Shopify, Stripe, PayPal
                      and Konnektive.
                    </p>
                  </div>
                  <div className="cta-actions">
                    <a className="button primary" href={`tel:${phone}`} data-conversion="call">
                      <Send size={17} aria-hidden="true" /> Call {phoneDisplay}
                    </a>
                    <a
                      className="button cta-secondary"
                      href={bookingUrl}
                      {...externalLinkProps(bookingUrl)}
                      data-conversion="booking"
                    >
                      Book a 15-minute call <Arrow />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </SiteFrame>
    </MotionConfig>
  );
}
