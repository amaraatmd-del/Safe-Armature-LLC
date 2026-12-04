import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowRightIcon, PhoneIcon } from "./Icons";

// Хуудасны төгсгөлд "Үнийн санал авах" уриалга
export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-ink-2 text-white">
      {/* Арын шулуун арматурын торон хээ (бүдэг) */}
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-20 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Үнийн санал</p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl">
            Төсөлдөө хэдэн метр
            <br />
            хэрэгтэй вэ?
          </h2>
          <p className="mt-4 text-zinc-400">Диаметр, хэмжээгээ илгээгээрэй — бид үнийн санал гаргаж өгнө.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold uppercase tracking-wider transition-colors hover:bg-accent-dark"
          >
            Үнийн санал авах
            <ArrowRightIcon />
          </Link>
          <span className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-6 py-3.5 text-sm font-semibold">
            <PhoneIcon className="h-4 w-4 text-accent" />
            {site.phone}
          </span>
        </div>
      </div>
    </section>
  );
}
