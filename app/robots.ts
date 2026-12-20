import { base } from "@/data/pages";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: base + "/sitemap.xml",
  };
}
