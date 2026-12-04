import Link from "next/link";
import applications from "@/data/applications.json";
import { HomeIcon, RoadIcon, FenceIcon, LeafIcon, GridIcon, DropIcon, ArrowRightIcon } from "./Icons";

// Нүүр хуудасны "Хэрэглээ" хэсэг (бараан дэвсгэр, icon-той картууд).
// Өгөгдөл data/applications.json-оос ирнэ. id бүрт icon оноож өгнө.
const ICONS = {
  foundation: HomeIcon,
  road: RoadIcon,
  fence: FenceIcon,
  greenhouse: LeafIcon,
  floor: GridIcon,
  water: DropIcon,
};

export default function UseCases() {
  return (
    <section className="bg-ink py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Хэрэглээ</p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Суурь бүрт
            <br />
            найдвартай
          </h2>
          <p className="mt-5 text-zinc-400">
            Байшингийн суурь, зам, хашаа, хүлэмж — чийг, давстай орчинд ч зэврэхгүй ажиллана.
          </p>
          <Link
            href="/applications"
            className="mt-8 inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors hover:border-accent hover:text-accent"
          >
            Дэлгэрэнгүй
            <ArrowRightIcon />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-3">
          {applications.map((a) => {
            const Icon = ICONS[a.id] ?? HomeIcon;
            return (
              <article
                key={a.id}
                className="rounded-xl border border-white/10 bg-ink-2 p-6 transition-colors hover:border-accent/50"
              >
                <Icon className="h-9 w-9 text-accent" />
                <h3 className="mt-5 font-display text-xl">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{a.description}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-accent">⌀ {a.diameters}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
