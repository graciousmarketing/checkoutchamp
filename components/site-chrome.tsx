"use client";

import { useState } from "react";
import { Mail, Menu, Send, X } from "lucide-react";

const telegram = "https://t.me/+923047296295";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="brand" href="/" aria-label="Gracious Marketing home">
          <img
            className="brand-logo"
            src="/gracious-marketing-logo.png"
            alt="Gracious Marketing"
          />
        </a>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="/" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="/services" onClick={() => setMenuOpen(false)}>
            Services
          </a>
          <a href="/about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
        <a className="telegram-link top-cta" href={telegram}>
          <Send size={16} aria-hidden="true" /> Telegram
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-brand">
          <a className="brand" href="/">
            <img
              className="brand-logo"
              src="/gracious-marketing-logo.png"
              alt="Gracious Marketing"
            />
          </a>
          <p>
            Custom Checkout Champ development for ecommerce brands, DTC
            operators and info-product businesses. Built by Gracious Marketing.
          </p>
          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/in/zohaibakhtar735/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <span aria-hidden="true">in</span>
            </a>
            <a
              href={telegram}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
            >
              <Send size={16} aria-hidden="true" />
            </a>
            <a href="/contact" aria-label="Contact">
              <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div>
          <h4>NAVIGATE</h4>
          <a href="/">Home</a>
          <a href="/services">Services</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>
        <div>
          <h4>SERVICES</h4>
          <a href="/services#checkout-pages">Checkout Pages</a>
          <a href="/services#landing-pages">Funnel Building</a>
          <a href="/services#upsells-downsells">Upsells &amp; Order Bumps</a>
          <a href="/services#shopify-integration">Shopify Integration</a>
          <a href="/services#konnektive-integration">Konnektive Integration</a>
        </div>
        <div>
          <h4>LEGAL</h4>
          <a href="/contact">Privacy Policy</a>
          <a href="/contact">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}

export function SiteFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`site-shell ${className}`}>
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}

export { telegram };
