import { site } from "@/lib/site";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      ...(site.demo
        ? { disallow: "/" }
        : { allow: "/", disallow: ["/cart", "/checkout", "/api/"] }),
    },
    sitemap: site.url + "/sitemap.xml",
  };
}
