import { siteUrl } from "./site";
import { services } from "./services-data";

export default function sitemap() {
  const paths = [
    "/", "/about", "/services", "/contact", "/mocup", "/video",
    ...services.map(({ slug }) => `/services/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}
