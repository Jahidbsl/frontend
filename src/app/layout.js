import Navbar from "@/components/Navbar";
import "./globals.css";
import { siteUrl } from "./site";
import Footer from "@/components/Footer";
import Banner from "@/components/Banner";
import ScrollLine from "@/components/ScrollLine";

const title = "Graphic Designer in Bangladesh | Logo & Branding - Sahazadi";
const description = "Suraea Easmin Sahazadi is a graphic designer in Bangladesh specializing in logo design, brand identity, T-shirt design, vector illustration, packaging and print design. Explore my portfolio and hire me on Fiverr.";


export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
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
  openGraph: { title, description, url: "/", siteName: "Sahazadi Designs", type: "website" },
  twitter: { card: "summary_large_image", title, description },
  verification: { google: "4M-Xall_f3tTcfGz_i3lqiihhHBks8szXEuoFWA7eZA" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Suraea Easmin Sahazadi",
  alternateName: "sahazadidesigns",
  jobTitle: "Brand Identity, Logo and Vector Designer",
  url: siteUrl,
  image: `${siteUrl}/sahazadi.png`,
  sameAs: [
    "https://www.behance.net/suraeasahazad",
    "https://www.fiverr.com/kaziaklima",
    "https://www.instagram.com/sahazadidesigns",
    "https://www.facebook.com/sahazadi.graphicdesigner",
    "https://www.pinterest.com/sahazadidesigns",
    "https://www.dribbble.com/sahazadidesigns",
    "https://www.linkedin.com/in/sahazadidesigns",
    "https://www.reddit.com/u/sahazadidesigns",
    "https://www.youtube.com/@sahazadidesigns",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <div className="flex-1">
          <ScrollLine>
            <Banner />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            {children}
          </ScrollLine>
        </div>
        <Footer />
      </body>
    </html>
  );
}
