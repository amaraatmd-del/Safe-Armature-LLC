"use client";
// "use client" — энэ компонент хэрэглэгчийн үйлдэлд (утасны цэс нээх/хаах) хариу үзүүлдэг
// тул браузер дээр ажиллах ёстой. useState, onClick зэргийг зөвхөн client компонентод ашиглана.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import { navLinks } from "@/lib/site";
import { MenuIcon, XIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false); // утасны цэс нээлттэй эсэх
  const pathname = usePathname(); // одоогийн хуудасны зам — идэвхтэй цэсийг тодруулахад

  // Идэвхтэй цэс мөн эсэхийг шалгана ("/" нь зөвхөн яг таарвал идэвхтэй)
  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    // sticky — гүйлгэхэд дээд талдаа наалдаж үлдэнэ. Бараан, хагас тунгалаг (glass).
    <header className="glass sticky top-0 z-40 border-b border-white/10 text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo dark className="h-9 sm:h-10" />

        {/* Компьютерийн цэс: lg (1024px)-ээс дээш харагдана */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Үндсэн цэс">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative px-3 py-2 text-[13px] font-medium uppercase tracking-wider transition-colors ${
                isActive(link.href) ? "text-accent" : "text-zinc-300 hover:text-white"
              }`}
            >
              {link.label}
              {/* Идэвхтэй цэсний доорх нимгэн зураас */}
              {isActive(link.href) && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-accent" />}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-md border border-accent/70 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-accent sm:inline-block"
          >
            Үнийн санал авах
          </Link>

          {/* Утас/таблетын цэсний товч */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-md p-2 text-zinc-200 hover:bg-white/10 lg:hidden"
            aria-label={open ? "Цэс хаах" : "Цэс нээх"}
            aria-expanded={open}
          >
            {open ? <XIcon className="h-6 w-6" /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Утасны цэс — open үед л харагдана */}
      {open && (
        <nav className="border-t border-white/10 bg-ink lg:hidden" aria-label="Утасны цэс">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)} // холбоос дарахад цэсийг хаана
                className={`rounded-md px-3 py-3 text-base font-medium ${
                  isActive(link.href) ? "bg-white/5 text-accent" : "text-zinc-200 hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-accent px-3 py-3 text-center font-semibold text-white sm:hidden"
            >
              Үнийн санал авах
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
