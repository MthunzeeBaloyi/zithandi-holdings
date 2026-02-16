import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ZiThandi Holdings Pty Ltd",
  description:
    "ZiThandi Holdings Pty Ltd is a diversified South African holding company operating across technology, property, logistics, financial services, and agriculture.",
  keywords: [
    "ZiThandi Holdings",
    "South African Holding Company",
    "Technology",
    "Property",
    "Logistics",
    "FinTech",
    "Agriculture",
  ],
  openGraph: {
    title: "ZiThandi Holdings Pty Ltd",
    description:
      "Building Communities. Creating Legacy. Driving Innovation.",
    url: "https://www.zithandiholdings.co.za",
    siteName: "ZiThandi Holdings",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ZiThandi Holdings Pty Ltd",
    url: "https://www.zithandiholdings.co.za",
    founder: {
      "@type": "Person",
      name: "Solomon Mthunzi Baloyi",
    },
    foundingLocation: {
      "@type": "Place",
      name: "South Africa",
    },
  };

  return (
    <html lang="en">
      <body className="bg-neutral-950 text-neutral-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />

        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}