import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Script from "next/script";

export const metadata: Metadata = {
  title: "GeoTapp: Gestione Intelligente Team sul Campo | Tracciamento GPS Avanzato",
  description: "Ottimizza la gestione del tuo team con GeoTapp. Tracciamento GPS in tempo reale, gestione task intelligente, reportistica avanzata. Aumenta produttività del 35%. Prova gratuita 14 giorni.",
  keywords: "gestione team, tracciamento GPS, app lavoro, geolocalizzazione, timbratura digitale, reportistica aziendale, SaaS Italia, team mobile, produttività aziendale",
  authors: [{ name: "GeoTapp Team" }],
  openGraph: {
    title: "GeoTapp: La Soluzione Definitiva per la Gestione Team sul Campo",
    description: "Tracciamento GPS avanzato, timbratura digitale, task management intelligente, analytics in tempo reale. 500+ aziende già trasformate.",
    url: "https://geotapp.com",
    siteName: "GeoTapp",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "GeoTapp Dashboard - Interfaccia intuitiva per gestione team",
      },
    ],
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GeoTapp: Gestione Intelligente Team sul Campo",
    description: "Tracciamento GPS avanzato e timbratura digitale per aumentare produttività aziendale. Prova gratuita ora.",
    images: ["/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://geotapp.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="scroll-smooth">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <meta name="theme-color" content="#1976D2" />
      </head>
      <body className="bg-geotapp-light-gray text-geotapp-dark-gray font-roboto antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-16 overflow-x-hidden">
          {children}
        </main>
        
        {/* Structured Data for Organization */}
        <Script id="organization-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "GeoTapp",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "Android, iOS, Web",
          "offers": {
            "@type": "Offer",
            "price": "19.00",
            "priceCurrency": "EUR"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "ratingCount": "500"
          },
          "description": "GeoTapp è una soluzione SaaS per la gestione di team sul campo con tracciamento GPS e timbratura digitale."
        })}} />
        
        {/* Structured Data for Software Application */}
        <Script id="software-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "GeoTapp",
          "url": "https://geotapp.com",
          "logo": "https://geotapp.com/logo.png",
          "sameAs": [
            "https://facebook.com/geotapp",
            "https://twitter.com/geotapp",
            "https://linkedin.com/company/geotapp",
            "https://instagram.com/geotapp"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+39-02-123-4567",
            "contactType": "customer service",
            "availableLanguage": ["Italian", "English"]
          }
        })}} />
      </body>
    </html>
  );
}
