import { products } from "@/lib/catalogue";
import { site } from "@/lib/site";
export default function sitemap() {
  if (site.demo) return [];
  return [
    "",
    "/products",
    "/about",
    "/contact",
    "/consultation",
    "/privacy",
    "/terms",
    ...products.filter((p) => p.published).map((p) => "/products/" + p.slug),
  ].map((path) => ({ url: site.url + path }));
}
