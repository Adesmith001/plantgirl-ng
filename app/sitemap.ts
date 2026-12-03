import { products } from "@/lib/catalogue";
import { stories } from "@/lib/learn";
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
    "/learn",
    ...stories.map((s) => "/learn/" + s.slug),
    ...products.filter((p) => p.published).map((p) => "/products/" + p.slug),
  ].map((path) => ({ url: site.url + path }));
}
