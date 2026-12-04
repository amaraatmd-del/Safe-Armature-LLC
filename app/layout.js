import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { site, baseKeywords } from "@/lib/site";

// Inter фонт — "cyrillic" subset заавал нэмнэ, эс тэгвээс монгол үсэг өөр фонтоор харагдана.
// variable — CSS хувьсагч (--font-inter) болгож, globals.css-д ашиглана.
const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });
// Гарчгийн serif фонт — мөн кирилл үсэгтэй
const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-playfair",
  display: "swap",
});

// Бүх хуудсанд хамаарах үндсэн SEO тохиргоо. Хуудас бүр өөрийн metadata-гаар үүнийг дарна.
export const metadata = {
  metadataBase: new URL(site.url), // canonical, OG зэрэг харьцангуй URL-ыг бүтэн болгоно
  title: {
    default: `${site.name} — Полимер арматур, шилэн арматур`,
    template: `%s | ${site.shortName}`, // %s нь хуудас бүрийн title-аар солигдоно
  },
  description:
    "Шилэн мяндас полимер (композит) арматур. Ган арматураас 2.5–3 дахин бат бөх, зэврэхгүй, хөнгөн. 2018 оноос хойш.",
  keywords: baseKeywords,
  openGraph: {
    type: "website",
    locale: "mn_MN",
    siteName: site.name,
  },
};

// Root layout — бүх хуудсыг ороох үндсэн бүтэц (Header + хуудас + Footer)
export default function RootLayout({ children }) {
  return (
    <html lang="mn" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        {/* flex-1 — контент бага ч Footer доод талдаа байрлана */}
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
