// Компанийн бүх ерөнхий мэдээллийг НЭГ газар хадгална.
// Утас, хаяг зэргийг жинхэнэ утгаар солиход зөвхөн энэ файлыг засахад хангалттай.

export const site = {
  name: "Сейф Арматур ХХК",
  nameEn: "Safe Armature Co., Ltd",
  shortName: "Сейф Арматур",
  foundedYear: 2018,
  yearsInBusiness: 8, // 2018 оноос хойш

  // Сайтын домэйн. Production дээр .env файлд NEXT_PUBLIC_SITE_URL тохируулна.
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  // ---- PLACEHOLDER-ууд: жинхэнэ мэдээллээр солино ----
  phone: "[УТАС]",
  phoneHref: "", // жишээ: "tel:+976XXXXXXXX". Хоосон бол товч /contact руу очно.
  email: "[ИМЭЙЛ]",
  address: "[ХАЯГ]",
  workHours: "[АЖЛЫН ЦАГ]",
  messengerUrl: "", // жишээ: "https://m.me/ТАНАЙ_ХУУДАС". Хоосон бол /contact руу очно.
  facebookUrl: "",
};

// Цэсний холбоосууд (Header, Footer, sitemap гурвуулаа үүнийг ашиглана)
export const navLinks = [
  { href: "/", label: "Нүүр" },
  { href: "/products", label: "Бүтээгдэхүүн" },
  { href: "/production", label: "Үйлдвэрлэл" },
  { href: "/comparison", label: "Харьцуулалт" },
  { href: "/applications", label: "Хэрэглээ" },
  { href: "/projects", label: "Төслүүд" },
  { href: "/faq", label: "Түгээмэл асуулт" },
  { href: "/branches", label: "Салбарууд" },
  { href: "/contact", label: "Холбоо барих" },
];

// Бүх хуудсанд нийтлэг SEO түлхүүр үгс
export const baseKeywords = [
  "полимер арматур",
  "шилэн арматур",
  "композит арматур",
  "шилэн мяндас арматур",
  "зэвэрдэггүй арматур",
  "Сейф Арматур",
];
