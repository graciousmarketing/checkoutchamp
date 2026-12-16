"use client";

import { Send, Sparkles } from "lucide-react";
import { MotionConfig, motion } from "framer-motion";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  BookingLink,
  SiteFrame,
  telegram,
} from "./site-chrome";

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

const serviceSlugs = [
  "checkout-pages",
  "landing-pages",
  "upsells-downsells",
  "order-bumps",
  "thank-you-pages",
  "quiz-and-lead-funnels",
  "payment-gateways",
  "konnektive-integration",
  "shopify-integration",
];

export function ServicesPage() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [openMobileServiceIndex, setOpenMobileServiceIndex] = useState<
    number | null
  >(0);
  const [pendingHashScrollIndex, setPendingHashScrollIndex] = useState<
    number | null
  >(null);
  const mobileServiceButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [title, tagline, value, implementation, optimization] =
    services[activeServiceIndex];

  const selectService = (index: number) => {
    setActiveServiceIndex(index);

    if (window.matchMedia("(max-width: 900px)").matches) {
      const shouldOpen = openMobileServiceIndex !== index;
      setOpenMobileServiceIndex(shouldOpen ? index : null);

      if (shouldOpen) {
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        window.requestAnimationFrame(() => {
          mobileServiceButtonRefs.current[index]?.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "nearest",
          });
        });
      }
    } else {
      setOpenMobileServiceIndex(index);
    }
  };

  useEffect(() => {
    const syncServiceFromHash = () => {
      const index = serviceSlugs.indexOf(window.location.hash.slice(1));
      if (index >= 0) {
        setActiveServiceIndex(index);
        setOpenMobileServiceIndex(index);
        setPendingHashScrollIndex(index);
      }
    };

    syncServiceFromHash();
    window.addEventListener("hashchange", syncServiceFromHash);
    return () => window.removeEventListener("hashchange", syncServiceFromHash);
  }, []);

  useEffect(() => {
    if (
      pendingHashScrollIndex === null ||
      activeServiceIndex !== pendingHashScrollIndex ||
      openMobileServiceIndex !== pendingHashScrollIndex
    ) {
      return;
    }

    const panelVariant = window.matchMedia("(max-width: 900px)").matches
      ? "mobile"
      : "desktop";
    window.setTimeout(() => {
      document
        .getElementById(`service-detail-panel-${panelVariant}`)
        ?.scrollIntoView({
          behavior: "instant",
          block: "center",
        });
    }, 100);
    setPendingHashScrollIndex(null);
  }, [activeServiceIndex, openMobileServiceIndex, pendingHashScrollIndex]);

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
              <a
                className="button primary"
                href={telegram}
                target="_blank"
                rel="noreferrer"
              >
                <Send size={17} aria-hidden="true" /> Chat on Telegram
              </a>
              <BookingLink
                className="button secondary"
              >
                Book a 15-minute call <span aria-hidden="true">→</span>
              </BookingLink>
            </div>
          </div>
          <FunnelDashboard />
        </section>
        <MotionConfig reducedMotion="user">
          <section
            className="service-explorer"
            aria-labelledby="service-list-title"
          >
            <div className="service-explorer-intro">
              <span className="eyebrow">
                <i /> Checkout Champ services
              </span>
              <h2 id="service-list-title">
                Built around the full customer journey
              </h2>
            </div>
            <div className="service-explorer-layout">
              <nav className="service-selector" aria-label="Choose a service">
                <div className="service-selector-group">
                  <h3>What customers see, in order</h3>
                  <div className="service-selector-options">
                    {services
                      .slice(0, 6)
                      .map(([serviceTitle, serviceTagline], index) => (
                        <Fragment key={serviceTitle}>
                          <button
                            className={`service-option${activeServiceIndex === index ? " is-active" : ""}${openMobileServiceIndex === index ? " is-expanded" : ""}`}
                            type="button"
                            aria-pressed={activeServiceIndex === index}
                            aria-expanded={openMobileServiceIndex === index}
                            ref={(element) => {
                              mobileServiceButtonRefs.current[index] = element;
                            }}
                            onClick={() => selectService(index)}
                          >
                            <span className="service-option-copy">
                              <strong>{serviceTitle}</strong>
                              <span>{serviceTagline}</span>
                            </span>
                          </button>
                          {openMobileServiceIndex === index && (
                            <ServiceShowcase
                              variant="mobile"
                              serviceIndex={index}
                              title={title}
                              tagline={tagline}
                              value={value}
                              implementation={implementation}
                              optimization={optimization}
                            />
                          )}
                        </Fragment>
                      ))}
                  </div>
                </div>
                <div className="service-selector-group">
                  <h3>Behind the checkout</h3>
                  <div className="service-selector-options">
                    {services
                      .slice(6)
                      .map(([serviceTitle, serviceTagline], offset) => {
                        const index = offset + 6;

                        return (
                          <Fragment key={serviceTitle}>
                            <button
                              className={`service-option${activeServiceIndex === index ? " is-active" : ""}${openMobileServiceIndex === index ? " is-expanded" : ""}`}
                              type="button"
                              aria-pressed={activeServiceIndex === index}
                              aria-expanded={openMobileServiceIndex === index}
                              ref={(element) => {
                                mobileServiceButtonRefs.current[index] = element;
                              }}
                              onClick={() => selectService(index)}
                            >
                              <span className="service-option-copy">
                                <strong>{serviceTitle}</strong>
                                <span>{serviceTagline}</span>
                              </span>
                            </button>
                            {openMobileServiceIndex === index && (
                              <ServiceShowcase
                                variant="mobile"
                                serviceIndex={index}
                                title={title}
                                tagline={tagline}
                                value={value}
                                implementation={implementation}
                                optimization={optimization}
                              />
                            )}
                          </Fragment>
                        );
                      })}
                  </div>
                </div>
              </nav>

              <ServiceShowcase
                variant="desktop"
                serviceIndex={activeServiceIndex}
                title={title}
                tagline={tagline}
                value={value}
                implementation={implementation}
                optimization={optimization}
              />
            </div>
          </section>
        </MotionConfig>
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

type ServiceShowcaseProps = {
  variant: "desktop" | "mobile";
  serviceIndex: number;
  title: string;
  tagline: string;
  value: string;
  implementation: string;
  optimization: string;
};

function ServiceShowcase({
  variant,
  serviceIndex,
  title,
  tagline,
  value,
  implementation,
  optimization,
}: ServiceShowcaseProps) {
  return (
    <article
      className={`service-showcase service-showcase-${variant}`}
      id={`service-detail-panel-${variant}`}
      aria-live="polite"
    >
      <ServicePreview serviceIndex={serviceIndex} />
      <motion.div
        className="service-showcase-content"
        key={serviceIndex}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <div className="service-showcase-heading">
          <div>
            <h3>{title}</h3>
            <p>{tagline}</p>
          </div>
        </div>
        <div className="service-insights">
          <div className="service-insight">
            <h4>Business value</h4>
            <p>{value}</p>
          </div>
          <div className="service-insight">
            <h4>How I build it</h4>
            <p>{implementation}</p>
          </div>
          <div className="service-insight">
            <h4>What I optimize</h4>
            <p>{optimization}</p>
          </div>
        </div>
        <div className="service-showcase-cta">
          <a className="button primary" href="/contact">
            Ask about {title.toLowerCase()}
            <Send size={16} aria-hidden="true" />
          </a>
          <span>Reply with a short plan, no call needed.</span>
        </div>
      </motion.div>
    </article>
  );
}

function ServicePreview({ serviceIndex }: { serviceIndex: number }) {
  let previewContent: ReactNode;

  switch (serviceIndex) {
    case 0:
      previewContent = (
        <div className="preview-form-grid">
          <div className="preview-field">Email</div>
          <div className="preview-field">Phone</div>
          <div className="preview-field preview-field-full">Card number</div>
          <div className="preview-field">MM / YY</div>
          <div className="preview-field">CVC</div>
          <div className="preview-action preview-action-full">
            Complete order
          </div>
        </div>
      );
      break;
    case 1:
      previewContent = (
        <div className="preview-video">
          <span className="preview-video-title" />
          <span className="service-preview-line service-preview-line-long" />
          <span className="service-preview-line" />
          <span className="preview-action">Watch the video</span>
          <span className="service-preview-line service-preview-line-short" />
        </div>
      );
      break;
    case 2:
      previewContent = (
        <div className="preview-stack">
          <span className="preview-status">Order confirmed</span>
          <div className="preview-offer">
            <strong>Wait, one more offer</strong>
            <span>Annual plan, save 30%.</span>
          </div>
          <span className="preview-action">Yes, add it</span>
          <span className="preview-secondary-action">No thanks</span>
        </div>
      );
      break;
    case 3:
      previewContent = (
        <div className="preview-stack">
          <div className="preview-field">Your order: Starter kit · $49</div>
          <div className="preview-bump">
            <span className="preview-checkbox" />
            <span>
              <strong>Add the setup guide</strong>
              <br />
              One tick, +$12 on this order.
            </span>
          </div>
          <span className="preview-action">Complete order</span>
        </div>
      );
      break;
    case 4:
      previewContent = (
        <div className="preview-stack">
          <span className="preview-status">✓ Order received</span>
          <span className="preview-progress">
            <i />
          </span>
          <span className="service-preview-line" />
          <div className="preview-button-row">
            <span className="preview-secondary-action">Track order</span>
            <span className="preview-secondary-action">Invite a friend</span>
          </div>
        </div>
      );
      break;
    case 5:
      previewContent = (
        <div className="preview-stack">
          <strong className="preview-question">
            What are you trying to fix?
          </strong>
          <span className="preview-choice">Low checkout completion</span>
          <span className="preview-choice preview-choice-active">
            Upsells don&apos;t convert
          </span>
          <span className="preview-choice">Subscription churn</span>
          <span className="preview-progress">
            <i />
          </span>
        </div>
      );
      break;
    case 6:
      previewContent = (
        <div className="preview-stack">
          <strong className="preview-question">Payment routing</strong>
          <div className="preview-system-row">
            <span>Stripe</span>
            <b>Primary</b>
          </div>
          <div className="preview-system-row">
            <span>PayPal</span>
            <b>Fallback</b>
          </div>
          <div className="preview-system-row">
            <span>Braintree</span>
            <b>Ready</b>
          </div>
        </div>
      );
      break;
    case 7:
      previewContent = (
        <div className="preview-stack">
          <div className="preview-system-row preview-system-row-active">
            <span>Order placed</span>
            <b>synced</b>
          </div>
          <div className="preview-system-row preview-system-row-active">
            <span>Subscription plan</span>
            <b>active</b>
          </div>
          <div className="preview-system-row">
            <span>Webhook → fulfillment</span>
            <b>queued</b>
          </div>
        </div>
      );
      break;
    default:
      previewContent = (
        <div className="preview-stack">
          <div className="preview-platforms">
            <span>Shopify</span>
            <span>Checkout Champ</span>
          </div>
          <div className="preview-system-row">
            <span>Products</span>
            <b>in sync</b>
          </div>
          <div className="preview-system-row">
            <span>Inventory</span>
            <b>in sync</b>
          </div>
        </div>
      );
  }

  return (
    <motion.div
      className="service-preview"
      key={serviceIndex}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      aria-hidden="true"
    >
      <div className="service-preview-window">{previewContent}</div>
    </motion.div>
  );
}

const chartBars = [28, 36, 34, 48, 42, 56, 66, 62, 81, 96];
const flowStages = ["Landing page", "Checkout", "Upsell"];

function FunnelDashboard() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.aside
        className="funnel-dashboard"
        aria-label="Checkout Champ funnel workflow preview"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <div className="dashboard-topbar">
          <div className="dashboard-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span className="dashboard-path">funnel / preview</span>
          <span className="dashboard-growth">
            <span>Preview</span>
          </span>
        </div>

        <div className="dashboard-content">
          <div className="conversion-panel">
            <span className="dashboard-label">Funnel workflow</span>
            <strong className="conversion-number">
              <span>Checkout</span>
              <span>Champ</span>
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
              <span aria-hidden="true">↗</span> Pages and integrations
            </div>
          </div>

          <div className="flow-panel">
            <div className="flow-panel-heading">
              <span>checkout flow</span>
              <span>preview</span>
            </div>
            {flowStages.map((label, index) => (
              <div className="flow-stage" key={label}>
                <div className="flow-stage-heading">
                  <span>{label}</span>
                  <span>Build step</span>
                </div>
                <div className="flow-stage-track" aria-hidden="true">
                  <motion.span
                    className={`flow-stage-fill flow-stage-fill-${index}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.35 + index * 0.16,
                      ease: "easeOut",
                    }}
                    style={{ width: "100%", transformOrigin: "left" }}
                  />
                </div>
              </div>
            ))}
            <motion.div
              className="order-bump-card"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.8, ease: "easeOut" }}
            >
              <div className="order-bump-label">
                <Sparkles size={14} aria-hidden="true" /> Optional funnel component
              </div>
              <strong>Post-purchase offer</strong>
              <div className="order-bump-stats">
                <span>Offer setup</span>
                <span>Routing</span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="dashboard-summary">
          <div>
            <strong>Build</strong>
            <span>Checkout</span>
          </div>
          <div>
            <strong>Connect</strong>
            <span>Konnektive</span>
          </div>
          <div>
            <strong>Review</strong>
            <span>Responsive</span>
          </div>
        </div>
      </motion.aside>
    </MotionConfig>
  );
}
