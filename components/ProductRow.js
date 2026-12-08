import Link from "next/link";
import data from "@/data/products.json";
import Reveal from "./Reveal";

// Диаметрүүдийн картын мөр (саарал хайрцагнууд). Жижиг дэлгэцэнд хажуу тийш гүйлгэгдэнэ.
export default function ProductRow() {
  return (
    <section className="bg-white pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">Бүтээгдэхүүн</h2>
          <p className="max-w-md text-sm text-zinc-600 sm:text-right">
            ⌀4–16 мм полимер арматур. Карт бүр ижил бат бөхтэй ган арматурын диаметрийг харуулна.
          </p>
        </div>

        <div className="-mx-4 mt-10 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-7 lg:overflow-visible">
          {data.products.map((p, i) => (
            <Reveal
              as={Link}
              delay={i * 80}
              key={p.id}
              href={`/contact?diameter=${p.diameter}`}
              className="group flex w-44 shrink-0 snap-start flex-col items-center rounded-xl bg-cream px-4 pb-6 pt-8 text-center transition-colors hover:bg-accent-light lg:w-auto"
            >
              <p className="font-display text-5xl font-semibold text-navy">
                <span className="text-2xl text-zinc-400">⌀</span>
                {p.diameter}
              </p>
              <p className="text-xs text-zinc-500">мм</p>

              {/* Шулуун арматурын жижиг дүрс — диаметр томрох тусам зузаан */}
              <div
                className="my-6 w-full rounded-full bg-[#d9c39a]"
                style={{
                  height: `${3 + p.diameter * 0.6}px`,
                  backgroundImage: "repeating-linear-gradient(100deg, transparent 0 9px, rgb(0 0 0 / 0.2) 9px 11px)",
                }}
              />

              <p className="text-sm font-medium text-navy">= ⌀{p.steelEquivalent} мм ган</p>
              <p className="mt-2 text-xs leading-snug text-zinc-500">{p.applications[0]}</p>
              {p.popular && (
                <span className="mt-3 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                  Их эрэлттэй
                </span>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
