import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Royal Screen Decors | Premium Interior Solutions in Pudukkottai",
  description:
    "Royal Screen Decors - Your trusted destination for premium PVC Panels, Wallpapers, Curtains, Blinds, Artificial Grass, Wooden Flooring, Decorative Screens & Interior Decoration Solutions in Pudukkottai, Tamil Nadu.",
  keywords:
    "Royal Screen Decors, PVC Panels Pudukkottai, Wallpapers, Curtains, Blinds, Artificial Grass, Wooden Flooring, Decorative Screens, Interior Decoration, Pudukkottai, Tamil Nadu",
  authors: [{ name: "Royal Screen Decors" }],
  openGraph: {
    title: "Royal Screen Decors | Premium Interior Solutions in Pudukkottai",
    description:
      "Transforming Spaces Into Masterpieces. Premium Screen Decors & Interior Solutions in Pudukkottai, Tamil Nadu.",
    type: "website",
    locale: "en_IN",
    siteName: "Royal Screen Decors",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Royal Screen Decors",
              description:
                "Premium Screen Decors & Interior Solutions in Pudukkottai",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Opposite Vest Theatre, E 2nd Street, T Nagar, Buvaneswari Nagar",
                addressLocality: "Pudukkottai",
                addressRegion: "Tamil Nadu",
                postalCode: "622001",
                addressCountry: "IN",
              },
              telephone: "+919876543210",
              url: "https://royalscreendecors.com",
              image: "/images/hero-bg.png",
              priceRange: "₹₹",
              openingHours: "Mo-Sa 09:00-21:00",
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
