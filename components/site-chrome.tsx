"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { Mail, Menu, Send, X } from "lucide-react";

export const telegram = "https://t.me/samdoomra";
export const phone = "+19292946691";
export const phoneDisplay = "(929) 294-6691";
export const email = "info@graciousmarketing.com";
const bookingUrl = "/api/booking";
const BookingPopupContext = createContext<(() => void) | null>(null);

type BookingLinkProps = Omit<React.ComponentProps<"a">, "href">;

export function BookingLink({
  children,
  onClick,
  ...props
}: BookingLinkProps) {
  const openBookingPopup = useContext(BookingPopupContext);

  if (!openBookingPopup) {
    throw new Error("BookingLink must be used inside SiteFrame.");
  }

  return (
    <a
      {...props}
      href={bookingUrl}
      target="_blank"
      rel="noreferrer"
      data-conversion="booking"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          event.preventDefault();
          openBookingPopup();
        }
      }}
    >
      {children}
    </a>
  );
}

function lockPageScroll() {
  const body = document.body;
  const scrollY = window.scrollY;
  const previousBodyStyles = {
    position: body.style.position,
    top: body.style.top,
    left: body.style.left,
    right: body.style.right,
    width: body.style.width,
  };

  body.style.position = "fixed";
  body.style.top = `-${scrollY}px`;
  body.style.left = "0";
  body.style.right = "0";
  body.style.width = "100%";

  return () => {
    Object.assign(body.style, previousBodyStyles);
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, scrollY);
    root.style.scrollBehavior = previousScrollBehavior;
  };
}

function BookingPopup({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      return lockPageScroll();
    }

    if (dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="booking-popup"
      aria-labelledby="booking-popup-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="booking-popup-header">
        <h2 id="booking-popup-title">Book a 15-minute call</h2>
        <button
          className="booking-popup-close"
          type="button"
          aria-label="Close booking dialog"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <iframe
        src={bookingUrl}
        title="Calendly appointment scheduler"
        loading="eager"
      />
    </dialog>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [backdropRoot, setBackdropRoot] = useState<HTMLElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setBackdropRoot(document.body);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    return lockPageScroll();
  }, [menuOpen]);

  return (
    <header className={menuOpen ? "site-header mobile-menu-open" : "site-header"}>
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
      {backdropRoot &&
        createPortal(
          <button
            className={menuOpen ? "nav-backdrop nav-backdrop-open" : "nav-backdrop"}
            type="button"
            aria-label="Close navigation"
            aria-hidden={!menuOpen}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          />,
          backdropRoot,
        )}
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
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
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
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <BookingPopupContext.Provider value={() => setBookingOpen(true)}>
      <>
        <div className={`site-shell ${className}`}>
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
        <BookingPopup
          open={bookingOpen}
          onClose={() => setBookingOpen(false)}
        />
      </>
    </BookingPopupContext.Provider>
  );
}

