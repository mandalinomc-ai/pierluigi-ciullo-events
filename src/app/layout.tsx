import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://pigi-events.vercel.app"),
  title: {
    default: "Pierluigi Ciullo | Bar Service & Media Strategy",
    template: "%s | Pierluigi Ciullo",
  },
  description:
    "Il format che unisce il gusto all'immagine. Servizio Bar Premium, Drone, Shooting e Selfie360 per eventi virali. Prenota entro il 1 giugno.",
  keywords: [
    "Pierluigi Ciullo",
    "bar service eventi",
    "media strategy eventi",
    "content creation eventi",
    "drone eventi",
    "selfie360",
    "social coverage",
    "+39 391 330 2558",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://pigi-events.vercel.app",
    siteName: "Pierluigi Ciullo",
    title: "Pierluigi Ciullo | Bar Service & Media Strategy",
    description:
      "Il format che unisce il gusto all'immagine. Servizio Bar Premium, Drone, Shooting e Selfie360 per eventi virali.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierluigi Ciullo | Bar Service & Media Strategy",
    description:
      "Servizio Bar Premium e content creation per eventi virali. Prenota entro il 1 giugno.",
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "events",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Pierluigi Ciullo - Bar Service & Media Strategy",
    url: "https://pigi-events.vercel.app",
    telephone: "+39 391 330 2558",
    sameAs: ["https://instagram.com/pierluigiciulloo"],
    description:
      "Servizio Bar Premium, Drone, Shooting e Selfie360 per eventi virali.",
    areaServed: "Italia",
  };

  return (
    <html
      lang="it"
      className={`${display.variable} ${dmSans.variable}`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
