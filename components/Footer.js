import Link from "next/link";
import Logo from "./Logo";
import { site } from "@/lib/site";
import { PhoneIcon, MapPinIcon, MailIcon } from "./Icons";

// Footer — цайвар саарал. Дээд мөрөнд лого + холбоо барих товч, дунд нь тайлбартай цэсний баганууд.
const columns = [
  { href: "/products", title: "Бүтээгдэхүүн", text: "⌀4–16 мм полимер арматур" },
  { href: "/production", title: "Үйлдвэрлэл", text: "Үйлдвэр, хүчин чадал" },
  { href: "/comparison", title: "Харьцуулалт", text: "Полимер ба ган арматур" },
  { href: "/applications", title: "Хэрэглээ", text: "Суурь, зам, хашаа, хүлэмж" },
  { href: "/projects", title: "Төслүүд", text: "Манай арматураар хийгдсэн" },
  { href: "/calculator", title: "Тооцоолуур", text: "Хэрэгтэй метрийг тооцох" },
  { href: "/faq", title: "Түгээмэл асуулт", text: "Түгээмэл асуултын хариулт" },
  { href: "/branches", title: "Салбарууд", text: "Борлуулалтын салбарын хаяг, утас" },
];

export default function Footer() {
  return (
    <footer className="bg-cream text-zinc-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-line py-10 sm:flex-row sm:items-center">
          <Logo className="h-14" />
          <Link
            href="/contact"
            className="rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            Холбоо барих
          </Link>
        </div>

        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-5">
          {columns.map((c) => (
            <Link key={c.href} href={c.href} className="group">
              <p className="font-display font-semibold text-navy group-hover:text-accent">{c.title}</p>
              <p className="mt-2 text-sm">{c.text}</p>
            </Link>
          ))}
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {site.phone}
            </li>
            <li className="flex items-start gap-2">
              <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {site.email}
            </li>
            <li className="flex items-start gap-2">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {site.address}
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-6 text-xs text-zinc-500 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} ({site.nameEn}). Бүх эрх хуулиар хамгаалагдсан.
          </p>
          <p>Шилэн мяндас полимер арматур үйлдвэрлэгч</p>
        </div>
      </div>
    </footer>
  );
}
