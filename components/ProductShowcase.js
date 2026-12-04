import Link from "next/link";
import data from "@/data/products.json";
import { ArrowRightIcon } from "./Icons";

// Нүүр хуудасны "Бүтээгдэхүүн" хэсэг (цайвар дэвсгэр, бараан картууд)
// Хамгийн их хэрэглэгддэг 4 диаметрийг харуулна. Бүгдийг /products хуудсанд.
const FEATURED = [6, 8, 10, 12];

export default function ProductShowcase() {
  const products = FEATURED.map((d) => data.products.find((p) => p.diameter === d)).filter(Boolean);

  return (
    <section className="bg-cream py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Манай бүтээгдэхүүн</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-navy sm:text-5xl">
            Шулуун.
            <br />
            Хөнгөн.
            <br />
            Зэврэхгүй.
          </h2>
          <p className="mt-5 text-zinc-600">
            ⌀4–16 мм шилэн мяндас полимер арматурыг өөрсдөө үйлдвэрлэдэг. Ижил бат бөхөд ганаас нарийн диаметр
            хангалттай.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-flex items-center gap-2 rounded-md border border-navy/30 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-navy transition-colors hover:border-accent hover:text-accent"
          >
            Бүх бүтээгдэхүүн
            <ArrowRightIcon />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
          {products.map((p) => (
            <Link
              key={p.id}
              href={`/contact?diameter=${p.diameter}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-ink p-7 text-white transition-transform hover:-translate-y-1"
            >
              {p.popular && (
                <span className="absolute right-5 top-5 rounded-full bg-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-wider">
                  Их эрэлттэй
                </span>
              )}

              <div>
                <p className="font-display text-6xl">
                  ⌀{p.diameter}
                  <span className="ml-1 font-sans text-lg text-zinc-400">мм</span>
                </p>
                <p className="mt-2 text-sm text-zinc-400">
                  = <span className="text-accent">⌀{p.steelEquivalent} мм</span> ган арматуртай ижил бат бөх
                </p>
              </div>

              {/* Шулуун арматурын дүрслэл — ховилтой саваа. Диаметр томрох тусам зузаан */}
              <div
                className="my-8 w-full rounded-full bg-[#d9c7a0]"
                style={{
                  height: `${4 + p.diameter * 0.75}px`,
                  backgroundImage:
                    "repeating-linear-gradient(100deg, transparent 0 12px, rgb(0 0 0 / 0.22) 12px 15px)",
                }}
              />

              <div className="flex items-end justify-between gap-4">
                <p className="text-sm text-zinc-300">{p.applications.slice(0, 2).join(" · ")}</p>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-accent group-hover:bg-accent">
                  <ArrowRightIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
