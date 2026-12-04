import { site, navLinks } from "@/lib/site";

// /sitemap.xml-ийг автоматаар үүсгэнэ — хайлтын системд сайтын бүх хуудсыг мэдэгдэнэ.
// Цэсэнд байгаа хуудсууд + цэсэнд ороогүй тооцоолуурын хуудас.
export default function sitemap() {
  const paths = [...navLinks.map((l) => l.href), "/calculator"];
  const now = new Date();

  return paths.map((path) => ({
    url: new URL(path, site.url).toString(),
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path === "/products" || path === "/contact" ? 0.9 : 0.7,
  }));
}
