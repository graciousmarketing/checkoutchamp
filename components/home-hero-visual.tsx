"use client";

import { motion } from "framer-motion";
import { CreditCard, Funnel, ShoppingCart, Store } from "lucide-react";

const featureCards = [
  {
    className: "funnel-card-checkout",
    title: "Checkout Pages",
    text: "Built to Convert",
    Icon: ShoppingCart,
  },
  {
    className: "funnel-card-shopify",
    title: "Shopify Integration",
    text: "Sync & Automate",
    Icon: Store,
  },
  {
    className: "funnel-card-payments",
    title: "Stripe & PayPal",
    text: "Seamless Payments",
    Icon: CreditCard,
  },
  {
    className: "funnel-card-upsells",
    title: "Funnels & Upsells",
    text: "Increase AOV",
    Icon: Funnel,
  },
];

export function HomeHeroVisual() {
  return (
    <div className="funnel-hero-visual">
      <div className="funnel-orbit funnel-orbit-one" />
      <div className="funnel-orbit funnel-orbit-two" />
      {featureCards.map(({ className, title, text, Icon }, index) => (
        <motion.div
          className={`funnel-feature-card ${className}`}
          key={title}
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={{ y: -6, scale: 1.035 }}
          transition={{
            duration: 0.65,
            delay: 0.28 + index * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="funnel-feature-icon">
            <Icon size={21} aria-hidden="true" />
          </span>
          <span>
            <strong>{title}</strong>
            <small>{text}</small>
          </span>
        </motion.div>
      ))}
      <motion.div
        className="funnel-laptop-wrap"
        initial={{ opacity: 0, rotateY: 14, rotateX: -7, z: -30 }}
        animate={{ opacity: 1, rotateY: 0, rotateX: 0, z: 0 }}
        whileHover={{ rotateY: -5, rotateX: 3, z: 18, scale: 1.02 }}
        transition={{
          duration: 0.9,
          delay: 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="funnel-laptop">
          <img
            className="funnel-laptop-image"
            src="/Funnel Builder Laptop Mockup.webp"
            alt="Checkout Champ funnel builder with checkout, Shopify, payment, and upsell integrations"
          />
        </div>
      </motion.div>
    </div>
  );
}
