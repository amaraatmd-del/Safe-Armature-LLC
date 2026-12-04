import { baseKeywords } from "./site";

// Хуудас бүрийн metadata-г нэг загвараар үүсгэх туслах функц.
// Next.js нь page.js-ээс export хийсэн `metadata` объектыг уншиж <title>, <meta> тагуудыг автоматаар үүсгэнэ.
export function pageMetadata({ title, description, path, keywords = [] }) {
  return {
    title, // layout.js дахь template-ээр "Гарчиг | Сейф Арматур" болно
    description,
    keywords: [...baseKeywords, ...keywords],
    alternates: { canonical: path }, // давхардсан контентоос сэргийлэх үндсэн URL
    openGraph: { title, description, url: path },
  };
}
