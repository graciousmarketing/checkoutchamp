"use client";

import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";

export function AboutHeroVisual() {
  return (
    <div className="about-hero-visual hero-visual">
      <motion.div
        className="portrait-card will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, rotateY: 14, rotateX: -7, z: -30 }}
        animate={{ opacity: 1, rotateY: 0, rotateX: 0, z: 0 }}
        whileHover={{ rotateY: -5, rotateX: 3, z: 18, scale: 1.02 }}
        transition={{
          duration: 0.9,
          delay: 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <img
          src="/Professional%20at%20Work%20with%20Laptop%20and%20Plant.png"
          alt="Gracious Marketing developer working at a laptop"
        />
      </motion.div>
      <ul className="about-certification-tags" aria-label="Credentials">
        <li className="about-certification-tag about-certification-tag-registered">
          <span className="about-certification-icon">
            <BadgeCheck size={18} aria-hidden="true" />
          </span>
          <span>
            <strong>Registered</strong>
            <small>Developer</small>
          </span>
        </li>
        <li className="about-certification-tag about-certification-tag-certified">
          <span className="about-certification-icon">
            <BadgeCheck size={18} aria-hidden="true" />
          </span>
          <span>
            <strong>Certified</strong>
            <small>Checkout Champ</small>
          </span>
        </li>
        <li className="about-certification-tag about-certification-tag-specialist">
          <span className="about-certification-icon">
            <BadgeCheck size={18} aria-hidden="true" />
          </span>
          <span>
            <strong>Specialist</strong>
            <small>Funnels &amp; Integrations</small>
          </span>
        </li>
      </ul>
    </div>
  );
}
