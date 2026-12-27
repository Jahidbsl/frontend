import { siteUrl } from "./site";
import { services } from "./services-data";

export default function sitemap() {
  return [
    { url: siteUrl },
    ...services.map(({ slug }) => ({ url: `${siteUrl}/services/${slug}` })),
  ];
}