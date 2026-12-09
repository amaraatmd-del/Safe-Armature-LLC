"use client";
// "use client" — гүйлгэлт, утасны цэс зэрэгт хариу үзүүлдэг тул браузер дээр ажиллана.
//
// Нүүр хуудсанд: hero видеон дээр тунгалаг (цагаан текст), доош гүйлгэмэгц цагаан болно.
// Бусад хуудсанд: үргэлж цагаан.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { navLinks } from "@/lib/site";
import { MenuIcon, XIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false); // утасны цэс нээлттэй эсэх
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Тунгалаг горим: зөвхөн нүүр хуудсанд, дээд хэсэгтээ байхад, цэс хаалттай үед
  const transparent = isHome && !scrolled && !open;

  // Идэвхтэй цэс мөн эсэхийг шалгана ("/" нь зөвхөн яг таарвал идэвхтэй)
  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`${isHome ? "fixed" : "sticky"} inset-x-0 top-0 z-40 animate-header-drop transition-colors duration-300 ${
        transparent ? "bg-transparent text-white" : "border-b border-line bg-white/95 text-navy backdrop-blur"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Logo dark={transparent} className="h-11 sm:h-14" />

        {/* Компьютерийн цэс: lg (1024px)-ээс дээш харагдана */}
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Үндсэн цэс">
          {navLinks
            .filter((l) => l.href !== "/")
            .map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "text-accent"
                    : transparent
                      ? "text-white/90 hover:text-white"
                      : "text-zinc-700 hover:text-navy"
                }`}
              >
                {link.label}
              </Link>
            ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/calculator"
            className={`hidden rounded-full border px-4 py-2 text-sm font-medium transition-colors sm:inline-block ${
              transparent ? "border-white/60 text-white hover:bg-white hover:text-navy" : "border-navy/20 text-navy hover:border-accent hover:text-accent"
            }`}
          >
            Тооцоолуур
          </Link>

          {/* Утас/таблетын цэсний товч */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`rounded-md p-2 xl:hidden ${transparent ? "text-white hover:bg-white/10" : "text-navy hover:bg-cream"}`}
            aria-label={open ? "Цэс хаах" : "Цэс нээх"}
            aria-expanded={open}
          >
            {open ? <XIcon className="h-6 w-6" /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Утасны цэс — open үед л харагдана */}
      {open && (
        <nav className="border-t border-line bg-white xl:hidden" aria-label="Утасны цэс">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)} // холбоос дарахад цэсийг хаана
                className={`rounded-md px-3 py-3 text-base font-medium ${
                  isActive(link.href) ? "bg-accent-light text-accent" : "text-zinc-800 hover:bg-cream"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-accent px-3 py-3 text-center font-semibold text-white"
            >
              Үнийн санал авах
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
