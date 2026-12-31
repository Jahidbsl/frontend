const image = { url: "/sahazadi.png", alt: "Suraea Easmin Sahazadi, graphic designer" };

export function pageMeta({ title, description, path }) {
  const full = `${title} - Sahazadi`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: "Sahazadi Designs",
      locale: "en_US",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}