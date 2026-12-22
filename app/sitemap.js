import { siteUrl } from "@/utils/siteInfo.mjs";

export default function sitemap() {
  return ["/", "/get-free-quote"].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
