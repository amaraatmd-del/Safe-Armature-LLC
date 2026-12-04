import Link from "next/link";
import Logo from "./Logo";
import { site, navLinks } from "@/lib/site";
import { PhoneIcon, MapPinIcon, MailIcon } from "./Icons";

// Footer — server компонент (интерактив зүйлгүй тул "use client" хэрэггүй)
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-zinc-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Logo dark className="h-14" />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
            {site.name} нь {site.foundedYear} оноос хойш {site.yearsInBusiness} жил тасралтгүй шилэн мяндас
            полимер арматур нийлүүлж байна. Зэврэхгүй, хөнгөн, ган арматураас 2.5–3 дахин бат бөх.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Цэс</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/calculator" className="hover:text-accent">
                Арматурын тооцоолуур
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Холбоо барих</h3>
          <ul className="mt-4 space-y-3 text-sm">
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
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {site.name} ({site.nameEn}). Бүх эрх хуулиар хамгаалагдсан.
          </p>
          <p>Шилэн мяндас полимер арматур</p>
        </div>
      </div>
    </footer>
  );
}
