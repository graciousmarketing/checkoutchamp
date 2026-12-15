import type { Metadata } from "next";
import Link from "next/link";
import { SiteFrame } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Thank You | Gracious Marketing",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <SiteFrame>
      <main className="inner-page">
        <section className="inner-section">
          <div className="section-intro">
            <span className="label">Message received</span>
            <h1>Thank you.</h1>
            <p>
              Your inquiry has been sent to Gracious Marketing. We will use the
              contact details you provided to respond.
            </p>
          </div>
          <Link className="button secondary" href="/">
            Return to the website
          </Link>
        </section>
      </main>
    </SiteFrame>
  );
}
