"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { SiteFrame, telegram } from "./site-chrome";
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
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function MarketingSite() {
  const [openFaq, setOpenFaq] = useState(0);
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
                  I build and optimize Checkout Champ funnels for ecommerce
                  brands. Checkout pages, landing pages, upsells, order bumps,
                  Stripe and PayPal integration, Shopify sync and Konnektive
                  campaigns. Clean code, measurable results and a checkout your
                  customers actually complete.
                </p>
                <div className="hero-actions">
                  <a className="button primary" href={telegram}>
                    <Send size={17} aria-hidden="true" /> Chat on Telegram
                  </a>
                  <a className="button secondary" href="#work">
                    View My Work <Arrow />
                  </a>
                </div>
              </div>
              <HomeHeroVisual />
            </div>
          </section>

          <section className="tool-strip">
            <p>PLATFORMS AND TOOLS I WORK WITH EVERY DAY</p>
            <div
              className="tool-list"
              role="group"
              aria-label="Checkout Champ, Shopify, and Konnektive CRM"
            >
              <div className="tool-track">
                <div className="tool-set">
                  <img
                    src="https://www.checkoutchampdeveloper.com/assets/logo-checkoutchamp-Dem67qFk.png"
                    alt="Checkout Champ"
                  />
                  <img
                    src="https://www.checkoutchampdeveloper.com/assets/logo-shopify-CC3OD1By.png"
                    alt="Shopify"
                  />
                  <img
                    src="https://www.checkoutchampdeveloper.com/assets/logo-konnektive-CMG1OBuI.png"
                    alt="Konnektive CRM"
                  />
                </div>
                <div className="tool-set" aria-hidden="true">
                  <img
                    src="https://www.checkoutchampdeveloper.com/assets/logo-checkoutchamp-Dem67qFk.png"
                    alt=""
                  />
                  <img
                    src="https://www.checkoutchampdeveloper.com/assets/logo-shopify-CC3OD1By.png"
                    alt=""
                  />
                  <img
                    src="https://www.checkoutchampdeveloper.com/assets/logo-konnektive-CMG1OBuI.png"
                    alt=""
                  />
                </div>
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
              {[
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
              ].map(([n, t, d, Icon]) => (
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
            <div className="services-grid">
              {services.map(([title, text], i) => {
                const Icon = serviceIcons[i];
                return (
                  <a className="service-card" href="#contact" key={title}>
                    <span className="card-icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={2} />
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
              <div className="hero-actions">
                <a className="button primary" href={telegram}>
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
                A sample of the kind of engagements I take on. Full case studies
                with metrics are available on request.
              </p>
            </div>
            <div className="projects-grid">
              {[
                [
                  "DTC SUPPLEMENTS",
                  "Subscription Funnel Rebuild",
                  "Migrated a six figure per month supplement brand from a custom checkout into Checkout Champ with recurring billing, post purchase upsells and Konnektive sync.",
                  "https://www.checkoutchampdeveloper.com/assets/product-detail-page-pLvx77W5.avif",
                ],
                [
                  "UPSELL & DOWNSELL",
                  "Upsell & Downsell in Champ",
                  "One click post purchase upsell and downsell flow built inside Checkout Champ to increase average order value without breaking the customer journey.",
                  "https://www.checkoutchampdeveloper.com/assets/upsell-downsell-champ-DRxJ5hiH.avif",
                ],
                [
                  "CUSTOM CHECKOUT",
                  "Custom Checkout Page in Champ",
                  "Fully branded checkout page built inside Checkout Champ with custom fields, trust badges, and mobile optimized layout for higher conversion rates.",
                  "https://www.checkoutchampdeveloper.com/assets/custom-checkout-page-champ-DX29MIvO.avif",
                ],
              ].map(([tag, title, text, image], i) => (
                <motion.article
                  className="project-card will-change-transform"
                  key={title}
                  style={{ transformStyle: "preserve-3d" }}
                  initial={{ opacity: 0, y: 36, rotateX: -9 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  whileHover={{
                    y: -6,
                    rotateY: i % 2 === 0 ? -3 : 3,
                    scale: 1.015,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="project-art">
                    <img src={image} alt={title} />
                    <span>{tag}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a href="#contact">
                    Full preview <Arrow />
                  </a>
                </motion.article>
              ))}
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
              <div className="faq-list">
                {faqs.map(([q, a], i) => (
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
                ))}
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
                    <a className="button primary" href={telegram}>
                      <Send size={17} aria-hidden="true" /> Chat on Telegram
                    </a>
                    <a className="button cta-secondary" href="/contact">
                      Use the contact form <Arrow />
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
