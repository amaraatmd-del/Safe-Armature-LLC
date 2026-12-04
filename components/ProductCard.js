import Link from "next/link";
import { CheckIcon } from "./Icons";

// Нэг диаметрийн бүтээгдэхүүний карт.
// props-оор products.json-ийн нэг объектыг авна.
export default function ProductCard({ product }) {
  const { diameter, steelEquivalent, applications, price, unit, popular } = product;

  return (
    <article
      className={`relative flex flex-col rounded-xl border bg-white p-6 transition-shadow hover:shadow-lg ${
        popular ? "border-accent ring-1 ring-accent" : "border-zinc-200"
      }`}
    >
      {popular && (
        <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
          Их эрэлттэй
        </span>
      )}

      {/* Том диаметр */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Полимер арматур</p>
          <p className="mt-1 text-5xl font-extrabold tracking-tight text-zinc-900">
            ⌀{diameter}
            <span className="ml-1 text-xl font-bold text-zinc-500">мм</span>
          </p>
        </div>
      </div>

      {/* Шулуун арматурын дүрслэл — зузаан нь диаметртэй пропорциональ */}
      <div
        className="mt-5 w-full rounded-sm bg-accent"
        style={{
          height: `${Math.max(4, diameter * 0.9)}px`,
          backgroundImage: "repeating-linear-gradient(90deg, transparent 0 12px, rgb(0 0 0 / 0.22) 12px 15px)",
        }}
        aria-hidden="true"
      />

      {/* Ган арматуртай дүйцэл */}
      <div className="mt-5 rounded-lg bg-zinc-100 px-4 py-3">
        <p className="text-sm text-zinc-600">Ган арматуртай дүйцэх</p>
        <p className="text-lg font-bold text-zinc-900">⌀{steelEquivalent} мм ган</p>
      </div>

      {/* Хэрэглээ */}
      <div className="mt-5 flex-1">
        <p className="text-sm font-semibold text-zinc-900">Хэрэглээ</p>
        <ul className="mt-2 space-y-1.5">
          {applications.map((app) => (
            <li key={app} className="flex items-start gap-2 text-sm text-zinc-600">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {app}
            </li>
          ))}
        </ul>
      </div>

      {/* Үнэ (placeholder) ба товч */}
      <div className="mt-6 flex items-center justify-between border-t border-zinc-200 pt-5">
        <p className="text-zinc-900">
          <span className="text-xl font-bold">
            {/* products.json-д үнийг тоогоор (₮) бичвэл "2 500 ₮" гэж харуулна */}
            {typeof price === "number" ? `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ₮` : price}
          </span>
          <span className="text-sm text-zinc-500"> / {unit}</span>
        </p>
        {/* ?diameter=... — contact хуудсан дахь формд диаметрийг урьдчилан сонгоно */}
        <Link
          href={`/contact?diameter=${diameter}`}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent"
        >
          Санал авах
        </Link>
      </div>
    </article>
  );
}
