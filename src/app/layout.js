import "./globals.css";
import { siteUrl } from "./site";

const title = "Sahazadi | Logo, Brand Identity & Vector Designer";
const description = "Logo design, brand identity, T-shirt graphics, image to vector conversion and vector cleanup in Adobe Illustrator.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Sahazadi Designs", type: "website" },
  twitter: { card: "summary_large_image", title, description },
  verification: { google: "4M-Xall_f3tTcfGz_i3lqiihhHBks8szXEuoFWA7eZA" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sahazadi",
  alternateName: "sahazadidesigns",
  jobTitle: "Brand Identity, Logo and Vector Designer",
  url: siteUrl,
  image: `${siteUrl}/sahazadi.png`,
  sameAs: [
    "https://www.behance.net/suraeasahazad",
    "https://www.fiverr.com/s/qbj13Kl",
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
    <html lang="en" suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {children}
      </body>
    </html>
  );
}
