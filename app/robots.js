import { site } from "@/lib/site";

// /robots.txt-ийг үүсгэнэ — хайлтын роботуудад бүх хуудсыг индексжүүлэхийг зөвшөөрч, sitemap-ын байршлыг заана.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
