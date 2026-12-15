"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, Send, X } from "lucide-react";

export const telegram = "https://t.me/samdoomra";
export const phone = "+19292946691";
export const phoneDisplay = "(929) 294-6691";
export const email = "info@graciousmarketing.com";
export const bookingUrl =
  process.env.NEXT_PUBLIC_BOOKING_URL || "/contact";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link
          className="brand"
          href="/"
          aria-label="Gracious Marketing home"
          onClick={() => setMenuOpen(false)}
        >
          <img
            className="brand-logo"
            src="/gracious-marketing-logo.png"
            alt="Gracious Marketing"
          />
        </Link>

        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <Link
            href="/"
            className={pathname === "/" ? "is-current" : undefined}
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/services"
            className={pathname === "/services" ? "is-current" : undefined}
            aria-current={pathname === "/services" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            href="/about"
            className={pathname === "/about" ? "is-current" : undefined}
            aria-current={pathname === "/about" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={pathname === "/contact" ? "is-current" : undefined}
            aria-current={pathname === "/contact" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
        </nav>

        <a className="telegram-link top-cta" href={`tel:${phone}`} data-conversion="call">
          <Send size={16} aria-hidden="true" /> {phoneDisplay}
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
          <Link className="brand" href="/">
            <img
              className="brand-logo"
              src="/gracious-marketing-logo.png"
              alt="Gracious Marketing"
            />
          </Link>

          <p>
            New York-based Checkout Champ and Konnektive development for NYC
            ecommerce brands. Delivery is supported by the wider Gracious
            Marketing team.
          </p>
          <address className="footer-contact">
            477 Madison Avenue, 6th Floor<br />
            New York, NY 10022 · Eastern Time<br />
            <a href={`tel:${phone}`} data-conversion="call">{phoneDisplay}</a><br />
            <a href={`mailto:${email}`}>{email}</a>
          </address>

          <div className="footer-socials">
            <a
              href={telegram}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
            >
              <Send size={16} aria-hidden="true" />
            </a>

            <Link href="/contact" aria-label="Contact">
              <Mail size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div>
          <h4>NAVIGATE</h4>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div>
          <h4>SERVICES</h4>
          <Link href="/services#checkout-pages">Checkout Pages</Link>
          <Link href="/services#landing-pages">Funnel Building</Link>
          <Link href="/services#upsells-downsells">
            Upsells &amp; Order Bumps
          </Link>
          <Link href="/services#shopify-integration">Shopify Integration</Link>
          <Link href="/services#konnektive-integration">
            Konnektive Integration
          </Link>
        </div>

        <div>
          <h4>LEGAL</h4>
          <a
            href="https://www.graciousmarketing.com/privacy-policy/"
            target="_blank"
            rel="noreferrer"
          >
            Privacy Policy
          </a>
          <a
            href="https://www.graciousmarketing.com/terms-and-conditions/"
            target="_blank"
            rel="noreferrer"
          >
            Terms &amp; Conditions
          </a>
          <a
            href="https://sales.graciousmarketing.com/"
            target="_blank"
            rel="noreferrer"
          >
            Full agency services ↗
          </a>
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

