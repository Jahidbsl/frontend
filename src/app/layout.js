import Navbar from "@/components/Navbar";
import "./globals.css";
import { siteUrl } from "./site";
import Footer from "@/components/Footer";
import Banner from "@/components/Banner";
import ScrollLine from "@/components/ScrollLine";
import { socialLinks } from "./social-links";
import { GoogleAnalytics } from '@next/third-parties/google';

const title = "Graphic Designer in Bangladesh | Logo & Branding - Sahazadi";
const description =
  "Graphic designer in Bangladesh for logos, branding, image to vector, T-shirt and packaging design. View Sahazadi's portfolio and hire on Fiverr.";
const image = { url: "/sahazadi.png", alt: "Suraea Easmin Sahazadi, graphic designer" };


export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s - Sahazadi" },
  description,

  keywords: [
    // Personal Branding
    "Suraea Easmin Sahazadi",
    "Sahazadi Designs",
    "Graphic Designer Portfolio",
    "Graphic Design Portfolio",

    // Location & Freelance
    "Graphic Designer in Bangladesh",
    "Freelance Graphic Designer in Bangladesh",
    "Professional Graphic Designer",
    "Creative Graphic Designer",
    "Freelance Graphic Designer",

    // Logo Design & Branding
    "Logo Designer in Bangladesh",
    "Logo Designer",
    "Logo Design",
    "Custom Logo Design",
    "Minimalist Logo Design",
    "Modern Logo Design",
    "Business Logo Design",
    "Brand Identity Design",
    "Branding Design",
    "Visual Identity Design",
    "Corporate Branding",
    "Brand Guidelines Design",

    // Vector & Illustration
    "Vector Designer",
    "Vector Illustration",
    "Vector Art",
    "Image to Vector",
    "Image Vectorization",
    "Vector Tracing",
    "Raster to Vector Conversion",
    "Adobe Illustrator Designer",
    "Digital Illustration",
    "Custom Illustration",

    // Apparel & Merchandise
    "T-Shirt Design",
    "Custom T-Shirt Design",
    "Hoodie Design",
    "Streetwear Design",
    "Apparel Graphic Design",
    "Merchandise Design",
    "Clothing Graphic Design",

    // Print & Packaging
    "Packaging Design",
    "Product Packaging Design",
    "Label Design",
    "Poster Design",
    "Banner Design",
    "Flyer Design",
    "Brochure Design",
    "Business Card Design",
    "Book Cover Design",
    "Print Design",
    "Print Ready Design",
    "Stationery Design",

    // Digital & Marketing Design
    "Social Media Design",
    "Social Media Graphics",
    "Marketing Materials Design",
    "Advertising Design",
    "Typography Design",
    "Editorial Design",
    "Creative Graphic Design",
    "Visual Communication Design",

    // Design Software & File Services
    "Adobe Illustrator",
    "Illustrator File Editing",
    "AI EPS SVG Vector Files",
    "SVG Design",
    "EPS Vector Design",
    "Vector File Conversion"
  ],

  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    siteName: "Sahazadi Designs",
    locale: "en_US",
    type: "website",
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  verification: { google: "4M-Xall_f3tTcfGz_i3lqiihhHBks8szXEuoFWA7eZA" },
};

const personId = `${siteUrl}/#person`;

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Sahazadi Designs",
      publisher: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "Suraea Easmin Sahazadi",
      alternateName: "sahazadidesigns",
      jobTitle: "Brand Identity, Logo and Vector Designer",
      url: siteUrl,
      image: new URL(image.url, siteUrl).toString(),
      address: { "@type": "PostalAddress", addressCountry: "BD" },
      knowsAbout: ["Logo design", "Brand identity", "T-shirt design", "Vector illustration", "Packaging design", "Print design"],
      sameAs: socialLinks.map((link) => link.url),
    },
  ],
};

export default function RootLayout({ children }) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <div className="flex-1">
          <ScrollLine>
            <Banner />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            {children}
            {gaId && <GoogleAnalytics gaId={gaId} />}
          </ScrollLine>
        </div>
        <Footer />
      </body>
    </html>
  );
}
