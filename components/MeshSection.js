import Link from "next/link";
import data from "@/data/products.json";
import Reveal from "./Reveal";
import { ArrowRightIcon, CheckIcon } from "./Icons";

// Бэлэн полимер тор (сетка) — 3 × 1 м. Өгөгдөл: data/products.json → "mesh".
// Зураг: шулуун арматурын тор (SVG). Арматур НУГАЛААГҮЙ, огтлолцол бүрт уясан.
function MeshDrawing({ length, width }) {
  // 3 × 1 м, 20 см алхамтай тор → 15 × 5 нүд (бодит хэмжээтэй таарна).
  const W = 600, H = 200, ox = 40, oy = 20;
  const cols = 15, rows = 5;
  const xs = Array.from({ length: cols + 1 }, (_, i) => ox + (W * i) / cols);
  const ys = Array.from({ length: rows + 1 }, (_, i) => oy + (H * i) / rows);
  const bar = "#d4a85a";

  return (
    <svg viewBox="0 0 680 290" className="h-auto w-full" role="img" aria-label={`${length} × ${width} м хэмжээтэй бэлэн полимер тор`}>
      {/* Сүүдэр */}
      <rect x={ox + 6} y={oy + 8} width={W} height={H} rx="4" fill="#10153a" opacity="0.06" />
      {/* Хөндлөн, босоо шулуун арматур */}
      {ys.map((y) => (
        <line key={`h${y}`} x1={ox - 8} y1={y} x2={ox + W + 8} y2={y} stroke={bar} strokeWidth="5" strokeLinecap="round" />
      ))}
      {xs.map((x) => (
        <line key={`v${x}`} x1={x} y1={oy - 8} x2={x} y2={oy + H + 8} stroke={bar} strokeWidth="5" strokeLinecap="round" />
      ))}
      {/* Огтлолцлын уяа */}
      {xs.flatMap((x) => ys.map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.2" fill="#191640" opacity="0.55" />))}

      {/* Хэмжээсийн шугам: урт */}
      <g stroke="#ee9230" strokeWidth="1.5" fill="#ee9230">
        <line x1={ox} y1={oy + H + 34} x2={ox + W} y2={oy + H + 34} />
        <line x1={ox} y1={oy + H + 26} x2={ox} y2={oy + H + 42} />
        <line x1={ox + W} y1={oy + H + 26} x2={ox + W} y2={oy + H + 42} />
      </g>
      <text x={ox + W / 2} y={oy + H + 60} textAnchor="middle" fontSize="18" fontWeight="600" fill="#191640">
        {length} м
      </text>
      {/* Хэмжээсийн шугам: өргөн */}
      <g stroke="#ee9230" strokeWidth="1.5">
        <line x1={ox + W + 30} y1={oy} x2={ox + W + 30} y2={oy + H} />
        <line x1={ox + W + 22} y1={oy} x2={ox + W + 38} y2={oy} />
        <line x1={ox + W + 22} y1={oy + H} x2={ox + W + 38} y2={oy + H} />
      </g>
      <text x={ox + W + 30} y={oy + H / 2} textAnchor="middle" fontSize="18" fontWeight="600" fill="#191640" transform={`rotate(-90 ${ox + W + 30} ${oy + H / 2}) translate(0 -10)`}>
        {width} м
      </text>
    </svg>
  );
}

export default function MeshSection({ className = "bg-cream" }) {
  const m = data.mesh;
  const price = typeof m.price === "number" ? `${String(m.price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ₮` : m.price;
  const specs = [
    { label: "Хэмжээ", value: `${m.length} × ${m.width} м` },
    { label: "Талбай", value: `${m.length * m.width} м²` },
    { label: "Арматурын диаметр", value: m.barDiameter },
    { label: "Нүдний хэмжээ", value: m.cellSize },
  ];

  return (
    <section id="mesh" className={`scroll-mt-20 overflow-x-clip py-20 sm:py-24 ${className}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal from="left" className="rounded-2xl bg-white p-6 shadow-sm sm:p-10">
          <MeshDrawing length={m.length} width={m.width} />
        </Reveal>

        <Reveal from="right" delay={150}>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase italic tracking-[0.2em] text-zinc-500">
            <span className="h-4 w-1 bg-accent" />
            Шинэ бүтээгдэхүүн
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-navy sm:text-4xl">
            {m.name} {m.length}×{m.width} м
          </h2>
          <p className="mt-4 max-w-lg text-zinc-600">
            Урьдчилан бэлтгэсэн полимер арматурын тор. Талбай дээр нэг бүрчлэн уях шаардлагагүй — тавиад
            шууд цутгана. Хөнгөн тул зөөж, тавихад хялбар.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-3">
            {specs.map((s) => (
              <div key={s.label} className="rounded-lg bg-white px-4 py-3">
                <dt className="text-xs text-zinc-500">{s.label}</dt>
                <dd className="mt-1 font-display text-lg font-semibold text-navy">{s.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-700">
            {m.applications.map((a) => (
              <li key={a} className="flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4 text-accent" />
                {a}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/contact?diameter=mesh"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Үнийн санал авах
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <p className="text-sm text-zinc-600">
              <span className="font-display text-xl font-semibold text-navy">{price}</span> / {m.unit}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
