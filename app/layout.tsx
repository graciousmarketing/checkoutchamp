import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Checkout Champ Developer in New York | Gracious Marketing",
  description:
    "New York-based Checkout Champ and Konnektive development for NYC ecommerce brands, including checkout pages, funnels, upsells, and Shopify integrations.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA4_ID;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-NJF88CX5";
  // Gracious Marketing site assistant (chat + voice). Both values are public: the key only works on this site's domain.
  const assistantUrl = process.env.NEXT_PUBLIC_ASSISTANT_URL || "https://checkoutchamp-chatagent.vercel.app";
  const assistantKey = process.env.NEXT_PUBLIC_ASSISTANT_KEY;
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Gracious Marketing",
    email: "info@graciousmarketing.com",
    telephone: "+1-929-294-6691",
    areaServed: {
      "@type": "State",
      name: "New York",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "477 Madison Avenue, 6th Floor",
      addressLocality: "New York",
      addressRegion: "NY",
      postalCode: "10022",
      addressCountry: "US",
    },
  };

  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {gtmId && (
          <Script id="gtm-script" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-script" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
          }}
        />
        <Script id="conversion-tracking" strategy="afterInteractive">
          {`document.addEventListener('click',function(e){var el=e.target.closest('[data-conversion]');if(!el)return;window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:el.getAttribute('data-conversion')+'_click',conversion_type:el.getAttribute('data-conversion')});});`}
        </Script>
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
        {assistantKey && (
          <Script
            id="site-assistant"
            src={`${assistantUrl.replace(/\/+$/, "")}/voice-widget.js`}
            data-key={assistantKey}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
