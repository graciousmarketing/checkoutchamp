"use client";

import { Send, Sparkles } from "lucide-react";
import { useEffect } from "react";
import {
  MotionConfig,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { SiteFrame, telegram } from "./site-chrome";

const services = [
  [
    "Custom Checkout Pages",
    "The one page every dollar has to pass through.",
    "Checkout pages decide whether an ad click turns into revenue. Layout, trust signals, form length and payment options like Stripe, PayPal and Apple Pay all move conversion.",
    "Custom HTML, CSS and JavaScript layered on Checkout Champ. Mobile-first responsive design, deferred scripts, minimal external requests and clean field validation.",
    "Split testing on layouts, trust elements, form length and payment button positioning.",
  ],
  [
    "High Converting Landing Pages",
    "Pre-sell pages that respect the traffic source.",
    "Landing pages carry the burden of matching the ad. Message match, load time and scroll depth determine whether visitors ever reach checkout.",
    "Long-form VSL pages, advertorials and product pages built inside Checkout Champ with fast LCP, image optimization and analytics wired in from day one.",
    "Hero split tests, section reordering, sticky CTAs and exit-intent variants measured through the same reporting stack.",
  ],
  [
    "Upsells And Downsells",
    "One-click offers that move average order value.",
    "A well-placed upsell can add meaningful revenue without acquiring another customer when the offer and timing are right.",
    "Post-purchase flows configured with one-click acceptance, conditional routing and payment-safe product logic.",
    "Offer sequencing, price anchoring, downsell timing and mobile presentation tested against AOV and take rate.",
  ],
  [
    "Order Bumps",
    "Small additions that compound across every order.",
    "Order bumps make the buying moment work harder by adding a relevant, easy-to-understand upgrade before payment.",
    "Custom bump components with clear copy, responsive layout and tracking across Checkout Champ campaigns.",
    "Copy, placement, default state and offer relevance optimized for attach rate without distracting from checkout.",
  ],
  [
    "Thank You Pages",
    "The first moment after the sale is the next opportunity.",
    "A thank-you page confirms trust, reduces support tickets and creates a clean handoff into onboarding, referrals or the next offer.",
    "Branded confirmation pages with fulfillment guidance, pixels, analytics and follow-up offers connected to the correct campaign.",
    "Post-purchase education, referral prompts, survey placement and next-step CTAs improved with real customer behavior.",
  ],
  [
    "Quiz And Lead Funnels",
    "Turn cold traffic into a better-fit conversation.",
    "Quiz funnels capture intent and use answers to route visitors toward the right offer, message or sales path.",
    "Multi-step quiz logic, lead capture, conditional results and CRM handoff built around your acquisition source.",
    "Question order, completion friction, results pages and segmented follow-up measured from first click to conversion.",
  ],
  [
    "Payment Gateway Integration",
    "Payment routing that does not get in the way.",
    "Payment failures cost revenue and confidence. Correct gateway configuration keeps good customers moving through the funnel.",
    "Stripe, PayPal, Braintree and processor cascading configured with validation, fallback logic and test transactions.",
    "Decline recovery, payment method order, error states and gateway routing monitored after launch.",
  ],
  [
    "Konnektive Integration",
    "Your CRM, campaigns and subscriptions working as one system.",
    "Konnektive holds the operational layer behind offers, subscriptions, fulfillment and customer lifecycle management.",
    "Campaign setup, subscription plans, CRM sync, webhooks and status mapping connected end to end.",
    "Webhook reliability, recurring billing states, cancellation paths and internal reporting kept accurate.",
  ],
  [
    "Shopify Integration",
    "Connect the storefront to a stronger post-cart experience.",
    "Shopify is excellent at catalog and commerce operations. Checkout Champ can take over the parts of the journey where funnels and offers matter most.",
    "Product sync, inventory, fulfillment, analytics and post-cart flows wired cleanly between Shopify and Checkout Champ.",
    "Product handoff, inventory edge cases, fulfillment events and attribution checked across the full customer journey.",
  ],
];

export function ServicesPage() {
  return (
    <SiteFrame className="services-page">
      <main>
        <section className="services-hero section-pad">
          <div className="services-hero-copy">
            <span className="eyebrow">
              <i /> Services built to convert
            </span>
            <h1>
              Checkout Champ
              <br />
              Development Services
            </h1>
            <p>
              Checkout pages, upsells, order bumps, quiz funnels and platform
              integrations built by a developer who lives inside Checkout Champ.
            </p>
            <div className="hero-actions">
              <a className="button primary" href={telegram}>
                <Send size={17} aria-hidden="true" /> Chat on Telegram
              </a>
              <a className="button secondary" href="/#contact">
                Contact form <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <FunnelDashboard />
        </section>
        <nav className="service-pills" aria-label="Services navigation">
          <div className="service-pills-inner">
            {services.map(([title], i) => (
              <a href={`#service-${i + 1}`} key={title}>
                <span>{["▣", "▦", "⌁", "✓", "♧", "✣", "♧", "⌘", "↔"][i]}</span>
                {title}
              </a>
            ))}
          </div>
        </nav>
        <section className="service-detail-list">
          {services.map(
            ([title, tagline, value, implementation, optimization], i) => (
              <article
                className="service-detail"
                id={`service-${i + 1}`}
                key={title}
              >
                <div className="service-detail-head">
                  <span className="detail-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2>{title}</h2>
                    <p className="detail-tagline">{tagline}</p>
                  </div>
                </div>
                <div className="detail-columns">
                  <div>
                    <span className="detail-label">Business value</span>
                    <p>{value}</p>
                  </div>
                  <div>
                    <span className="detail-label">
                      Technical implementation
                    </span>
                    <p>{implementation}</p>
                  </div>
                  <div>
                    <span className="detail-label">
                      Optimization opportunities
                    </span>
                    <p>{optimization}</p>
                  </div>
                </div>
              </article>
            ),
          )}
        </section>
        <section className="cta-section">
          <div className="cta-container">
            <div className="cta-panel">
              <div className="cta-panel-content">
                <div className="cta-copy">
                  <span className="cta-eyebrow">Ready when you are</span>
                  <h2>Build the checkout your customers complete.</h2>
                  <p>
                    Tell me about the offer, the funnel and where it is stuck. I
                    will come back with a short plan for how to build or fix it
                    inside Checkout Champ.
                  </p>
                </div>
                <div className="cta-actions">
                  <a className="button primary" href={telegram}>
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

function AnimatedMetric({
  value,
  decimals = 0,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const count = useMotionValue(0);
  const display = useTransform(
    count,
    (current) => `${current.toFixed(decimals)}${suffix}`,
  );
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      count.set(value);
      return;
    }

    const controls = animate(count, value, { duration: 1.2, ease: "easeOut" });
    return () => controls.stop();
  }, [count, reduceMotion, value]);

  return (
    <motion.span aria-label={`${value.toFixed(decimals)}${suffix}`}>
      {display}
    </motion.span>
  );
}

const chartBars = [28, 36, 34, 48, 42, 56, 66, 62, 81, 96];

function FunnelDashboard() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.aside
        className="funnel-dashboard"
        aria-label="Animated funnel performance dashboard"
        initial={{ opacity: 0, y: 24, rotateY: -7 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="dashboard-topbar">
          <div className="dashboard-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span className="dashboard-path">funnel / live</span>
          <span className="dashboard-growth">
            <AnimatedMetric value={34.8} decimals={1} suffix="%" />
          </span>
        </div>

        <div className="dashboard-content">
          <div className="conversion-panel">
            <span className="dashboard-label">Conversion rate</span>
            <strong className="conversion-number">
              <AnimatedMetric value={8.42} decimals={2} />
              <small>%</small>
            </strong>
            <div className="conversion-bars" aria-hidden="true">
              {chartBars.map((height, index) => (
                <motion.span
                  className={
                    index > 6
                      ? "conversion-bar conversion-bar-hot"
                      : "conversion-bar"
                  }
                  key={`${height}-${index}`}
                  style={{ height: `${height}%`, transformOrigin: "bottom" }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.18 + index * 0.055,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>
            <div className="conversion-trend">
              <span aria-hidden="true">↗</span> 2.6% vs. last build
            </div>
          </div>

          <div className="flow-panel">
            <div className="flow-panel-heading">
              <span>checkout flow</span>
              <span>12:48:09</span>
            </div>
            {[
              ["Landing page", 100],
              ["Checkout", 72],
              ["Upsell", 41],
            ].map(([label, percentage], index) => (
              <div className="flow-stage" key={label}>
                <div className="flow-stage-heading">
                  <span>{label}</span>
                  <span>{percentage}%</span>
                </div>
                <div
                  className="flow-stage-track"
                  role="progressbar"
                  aria-label={`${label} completion`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Number(percentage)}
                >
                  <motion.span
                    className={`flow-stage-fill flow-stage-fill-${index}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.35 + index * 0.16,
                      ease: "easeOut",
                    }}
                    style={{ width: `${percentage}%`, transformOrigin: "left" }}
                  />
                </div>
              </div>
            ))}
            <motion.div
              className="order-bump-card"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.8, ease: "easeOut" }}
            >
              <div className="order-bump-label">
                <Sparkles size={14} aria-hidden="true" /> Order bump live
              </div>
              <strong>Add premium protection</strong>
              <div className="order-bump-stats">
                <span>+ $28.00 AOV</span>
                <span>68% accept</span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="dashboard-summary">
          <div>
            <strong>
              <AnimatedMetric value={34} suffix="%" />
            </strong>
            <span>Conversion up</span>
          </div>
          <div>
            <strong>
              $<AnimatedMetric value={28} />
            </strong>
            <span>AOV lift</span>
          </div>
          <div>
            <strong>
              <AnimatedMetric value={2.1} decimals={1} suffix="s" />
            </strong>
            <span>LCP</span>
          </div>
        </div>
      </motion.aside>
    </MotionConfig>
  );
}
