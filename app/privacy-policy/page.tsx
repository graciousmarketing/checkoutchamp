import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Privacy Policy | Gracious Marketing",
};

const collectionPurposes = [
  "To understand customer needs regarding our services.",
  "To develop and provide our web site and our products and services for our customers.",
  "To fulfill your requests for products, services or information.",
  "To communicate with customers and site visitors, when necessary, and to inform customers of upgrades, as well as of other products and services available.",
  "To allow customers to access limited-entry areas of our site.",
  "To personalize some of our services and products for you and to deliver targeted advertisements and offers.",
  "To protect the services, products or rights of – including but not limited to the security or integrity of our website.",
  "To identify and resolve technical problems concerning our site, products, and services.",
];

export default function PrivacyPolicyPage() {
  return (
    <SiteFrame>
      <main className="inner-page legal-page">
        <article className="legal-document">
          <h1>Privacy Policy</h1>
          <p>
            We have established this Privacy Policy to explain how it protects
            and manages the personal information that it collects from you (the
            customer) online.
          </p>

          <section>
            <h2>Consent for Collection, Use, and Disclosure</h2>
            <p>
              Your use of this site and/or your registration for products and
              services here constitute your consent to the terms of this Privacy
              Policy. If you do not agree to the terms of this Privacy Policy,
              please do not use this website.
            </p>
          </section>

          <section>
            <h2>Accountability</h2>
            <p>
              We collect, at the time of your registration and your sign-on to
              our website, certain “personal information” (information that
              personally identifies you) including but not limited to your
              name, email address, and information about IP address. We take
              responsibility for your personal information to ensure
              compliance with the principles in this Privacy Policy.
            </p>
          </section>

          <section>
            <h2>Purposes for Collecting Personal Information</h2>
            <p>
              We collect and use personal information for the following
              Identified Purposes:
            </p>
            <ul>
              {collectionPurposes.map((purpose) => (
                <li key={purpose}>{purpose}</li>
              ))}
            </ul>
            <p>
              We also use personal information in an aggregate form (i.e., not
              individually attributable to you) for its business analysis,
              operational, marketing and other promotional purposes.
            </p>
          </section>

          <section>
            <h2>Limiting the Collection of Personal Information</h2>
            <p>
              We limit our collection of personal information to only that
              information which is necessary for the Identified Purposes. We do
              not direct our site to, nor does it knowingly collect any personal
              information from children under the age of thirteen.
            </p>
            <p>
              When you visit our website, a cookie may be placed on your
              computer or the cookie may be read if you have visited our website
              previously. We use cookies to allow us to determine which products
              and services you have already purchased/interested in, so that we
              do not provide redundant information to you. If you choose to not
              have your browser accept cookies from our website, you may not be
              able to view all the text on the screens, or to experience a
              personalized visit, or to subscribe to certain service and product
              offerings on our website.
            </p>
          </section>

          <section>
            <h2>Disclosure, Processing, and Retention</h2>
            <p>We do not sell, rent or disclose your personal information to anyone else.</p>
          </section>

          <section>
            <h2>Security Safeguards</h2>
            <p>We will use reasonable efforts to protect customers.</p>
          </section>
          <p>
            COPYING, DISTRIBUTING, UNAUTHORIZED ACCESS OF ANY CONTENT INCLUDING
            TEXT, IMAGES, STRATEGY, MAPS OR ANY OTHER ELEMENT PUBLISHED ON THIS
            SITE IS STRICTLY PROHIBITED.
          </p>
        </article>
      </main>
    </SiteFrame>
  );
}
