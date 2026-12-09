"use client";
// Арматурын тооцоолуур — хэрэглэгчийн оруулсан утгаар шууд тооцоолдог тул client компонент.
//
// Оролт: урт (м), өргөн (м), алхам (см), давхарга (1 эсвэл 2).
// Үр дүн (баруун тал): нийт метр + сонгосон диаметрийн 1 метрийн үнэ, нийт үнэ.
// Үнэ: data/products.json дахь тухайн диаметрийн "price"-д ТОО (₮/м) бичсэн бол нийт үнийг бодно,
//      "[ҮНЭ]" хэвээр байвал "[ҮНЭ]" гэж харуулна.
//
// Томьёо (нэг давхарга):
//   урт чиглэлийн мөр = өргөн / алхам + 1   → тус бүр "урт" метр
//   өргөн чиглэлийн мөр = урт / алхам + 1   → тус бүр "өргөн" метр
//   нийт = (урт чиглэлийн мөр × урт + өргөн чиглэлийн мөр × өргөн) × давхарга

import { useState } from "react";
import Link from "next/link";
import data from "@/data/products.json";

// Тоог "1 250" хэлбэрт оруулна (toLocaleString нь сервер/браузер дээр өөр гарч болдог тул ашиглаагүй)
const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

// Нэг чиглэлд хэдэн мөр арматур орох вэ: (хэмжээ / алхам) + 1 — хоёр захад заавал нэг мөр байна.
// 1e-9 нь 6 / 0.2 = 29.999… гэх мэт бутархайн алдаанаас сэргийлнэ.
const barsAcross = (span, spacing) => Math.floor(span / spacing + 1e-9) + 1;

export default function Calculator() {
  const [length, setLength] = useState("10");
  const [width, setWidth] = useState("8");
  const [spacing, setSpacing] = useState("20"); // см
  const [layers, setLayers] = useState(1);
  const [diameter, setDiameter] = useState(String(data.products.find((p) => p.popular)?.diameter ?? data.products[0].diameter));

  const product = data.products.find((p) => String(p.diameter) === diameter);
  const pricePerMeter = typeof product?.price === "number" ? product.price : null;

  const L = parseFloat(length);
  const W = parseFloat(width);
  const s = parseFloat(spacing) / 100; // см → м
  const isValid = L > 0 && W > 0 && s > 0 && s <= Math.min(L, W);

  let total = 0;
  let rowsAlongLength = 0;
  let rowsAlongWidth = 0;
  if (isValid) {
    rowsAlongLength = barsAcross(W, s); // урт чиглэлд тавих мөр (тус бүр L метр)
    rowsAlongWidth = barsAcross(L, s); // өргөн чиглэлд тавих мөр (тус бүр W метр)
    total = Math.ceil((rowsAlongLength * L + rowsAlongWidth * W) * layers);
  }
  const totalPrice = isValid && pricePerMeter !== null ? total * pricePerMeter : null;

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      {/* ---- Оролт ---- */}
      <form
        className="rounded-xl border border-line bg-white p-6 shadow-sm sm:p-8 lg:col-span-3"
        onSubmit={(e) => e.preventDefault()} // Enter дарахад хуудас дахин ачаалахаас сэргийлнэ
      >
        <h2 className="font-display text-xl font-semibold text-navy">Талбайн хэмжээ</h2>
        <p className="mt-1 text-sm text-zinc-500">Урт, өргөн, алхмаа оруулаад давхаргаа сонгоно уу.</p>

        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <NumberField id="length" label="Урт (м)" value={length} onChange={setLength} step="0.1" />
          <NumberField id="width" label="Өргөн (м)" value={width} onChange={setWidth} step="0.1" />
          <NumberField id="spacing" label="Алхам (см)" value={spacing} onChange={setSpacing} step="1" />
        </div>

        {/* Давхарга: 1 эсвэл 2 */}
        <fieldset className="mt-6">
          <legend className="block text-sm font-medium text-zinc-700">Давхарга</legend>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {[1, 2].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setLayers(n)}
                aria-pressed={layers === n}
                className={`rounded-lg border-2 px-4 py-3 text-left transition-colors ${
                  layers === n ? "border-accent bg-accent-light" : "border-line hover:border-zinc-300"
                }`}
              >
                <span className="block font-display text-lg font-semibold text-navy">{n} давхарга</span>
                <span className="text-xs text-zinc-500">{n === 1 ? "Доод тор" : "Доод + дээд тор"}</span>
              </button>
            ))}
          </div>
        </fieldset>

        {!isValid && (
          <p className="mt-5 rounded-md bg-red-50 px-4 py-2 text-sm text-red-700" role="alert">
            Урт, өргөн, алхам 0-ээс их, алхам нь урт, өргөнөөс бага байх ёстой.
          </p>
        )}

        <p className="mt-6 text-xs leading-relaxed text-zinc-500">
          * Тооцоо нь ойролцоо, залгаасны давхардал, хаягдлыг оруулаагүй. Полимер арматурыг нугалж болохгүй — булан,
          залгаас дээр шулуун арматурыг давхардуулан тавьж уяна.
        </p>
      </form>

      {/* ---- Үр дүн ---- */}
      <div className="flex flex-col rounded-xl bg-ink bg-grid p-6 text-white sm:p-8 lg:col-span-2" aria-live="polite">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Үр дүн</p>
            <p className="mt-3 text-sm text-zinc-400">Полимер арматур</p>
            <p className="font-display text-6xl font-semibold tracking-tight text-accent">
              ⌀{diameter}
              <span className="ml-1 text-2xl text-zinc-400">мм</span>
            </p>
            {product && <p className="mt-1 text-sm text-zinc-400">⌀{product.steelEquivalent} мм ган арматурын оронд</p>}
          </div>
          {/* Диаметр сонгох — үнийг тооцоход хэрэгтэй */}
          <label className="text-right text-xs text-zinc-400">
            Диаметр
            <select
              value={diameter}
              onChange={(e) => setDiameter(e.target.value)}
              className="mt-1.5 block rounded-md border border-white/20 bg-ink-2 px-3 py-2 text-sm font-semibold text-white focus:border-accent focus:outline-none"
            >
              {data.products.map((p) => (
                <option key={p.id} value={p.diameter}>
                  ⌀{p.diameter} мм
                </option>
              ))}
            </select>
          </label>
        </div>

        <dl className="mt-8 space-y-4 border-t border-white/15 pt-6">
          <Row label="Нийт урт" value={isValid ? `${fmt(total)} м` : "—"} big />
          {isValid && (
            <>
              <Row label="Талбай" value={`${+(L * W).toFixed(2)} м²`} />
              <Row label="Тор (нэг давхарга)" value={`${rowsAlongLength} × ${rowsAlongWidth} мөр`} />
              <Row label="Давхарга" value={`${layers}`} />
            </>
          )}
          <Row label="1 метрийн үнэ" value={pricePerMeter !== null ? `${fmt(pricePerMeter)} ₮` : "[ҮНЭ]"} />
          <Row label="Нийт үнэ (ойролцоо)" value={totalPrice !== null ? `${fmt(totalPrice)} ₮` : "[ҮНЭ]"} big={totalPrice !== null} />
        </dl>

        {/* Тооцооны үр дүнг contact форм руу дамжуулна */}
        <Link
          href={
            isValid
              ? `/contact?diameter=${diameter}&amount=${encodeURIComponent(`${fmt(total)} м`)}`
              : `/contact?diameter=${diameter}`
          }
          className="mt-8 block rounded-md bg-accent px-6 py-3.5 text-center font-semibold text-white transition-colors hover:bg-accent-dark"
        >
          Энэ хэмжээгээр үнийн санал авах
        </Link>
      </div>
    </div>
  );
}

const inputClass =
  "mt-1.5 block w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-zinc-900 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

function NumberField({ id, label, value, onChange, step }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-zinc-700">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min="0"
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </div>
  );
}

function Row({ label, value, big = false }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-sm text-zinc-400">{label}</dt>
      <dd className={big ? "text-2xl font-bold text-white" : "font-semibold text-zinc-200"}>{value}</dd>
    </div>
  );
}
