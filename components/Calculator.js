"use client";
// Тооцоолуур нь хэрэглэгчийн оруулсан утгаар шууд тооцоолдог тул client компонент.
//
// Хоёр горимтой:
//   1) "Талбайгаар" — суурь/шалны урт, өргөн, торын алхам, давхарга оруулахад хэдэн метр арматур,
//      хэдэн уяа хэрэгтэйг тооцно.
//   2) "Ширхгээр" — ган арматурын ширхэг, уртыг мэддэг бол шууд нийт метрийг гаргана.
// Үнэ: data/products.json дахь тухайн диаметрийн "price"-д ТОО (₮/м) бичсэн бол нийт үнийг бодно.
//      "[ҮНЭ]" хэвээр байвал үнийг "[ҮНЭ]" гэж харуулна.

import { useState } from "react";
import Link from "next/link";
import data from "@/data/products.json";

// Дүйцэх диаметрийн хүснэгт products.json-оос ирнэ (тоог тэнд засна)
const equivalents = data.equivalents;

// Тоог "1 250.5" хэлбэрт оруулна. toLocaleString-ийг ашиглаагүй шалтгаан: сервер (Node) ба
// браузер өөр тэмдэгт гаргаж "hydration mismatch" алдаа үүсгэж болдог.
const fmt = (n, digits = 2) => {
  const p = 10 ** digits;
  const [int, dec] = String(Math.round(n * p) / p).split(".");
  return int.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (dec ? "." + dec : "");
};

// Нэг чиглэлд хэдэн мөр арматур орох вэ: (хэмжээ / алхам) + 1, хоёр захад заавал нэг мөр байна.
// 1e-9 нь 6 / 0.2 = 29.999… гэх мэт бутархайн алдаанаас сэргийлнэ.
const barsAcross = (span, spacing) => Math.floor(span / spacing + 1e-9) + 1;

export default function Calculator() {
  const [mode, setMode] = useState("area"); // "area" | "count"
  const [steelDiameter, setSteelDiameter] = useState(String(equivalents[1]?.steel ?? equivalents[0].steel));

  // Талбайгаар
  const [areaLength, setAreaLength] = useState("10");
  const [areaWidth, setAreaWidth] = useState("8");
  const [spacing, setSpacing] = useState("20"); // см
  const [layers, setLayers] = useState("2");
  const [reserve, setReserve] = useState("10"); // % — давхардал (залгаас), хаягдал

  // Ширхгээр
  const [length, setLength] = useState("6");
  const [count, setCount] = useState("100");

  const match = equivalents.find((e) => e.steel === Number(steelDiameter));
  const product = match && data.products.find((p) => p.diameter === match.polymer);
  const pricePerMeter = typeof product?.price === "number" ? product.price : null;

  // ---- Тооцоолол ----
  let isValid = false;
  let totalMeters = 0;
  let details = []; // үр дүнгийн хэсэгт харуулах нэмэлт мөрүүд

  if (mode === "area") {
    const L = parseFloat(areaLength);
    const W = parseFloat(areaWidth);
    const s = parseFloat(spacing) / 100; // см → м
    const n = parseInt(layers, 10);
    const r = parseFloat(reserve);
    isValid = match && L > 0 && W > 0 && s > 0 && s <= Math.min(L, W) && n >= 1 && r >= 0;

    if (isValid) {
      const barsAlongLength = barsAcross(W, s); // урт чиглэлийн мөрүүд (тус бүр L метр)
      const barsAlongWidth = barsAcross(L, s); // өргөн чиглэлийн мөрүүд (тус бүр W метр)
      const netMeters = (barsAlongLength * L + barsAlongWidth * W) * n;
      totalMeters = netMeters * (1 + r / 100);
      const ties = barsAlongLength * barsAlongWidth * n; // огтлолцол бүрт нэг уяа

      details = [
        { label: "Талбай", value: `${fmt(L * W)} м²` },
        { label: "Тор (нэг давхарга)", value: `${barsAlongLength} × ${barsAlongWidth} мөр` },
        { label: "Цэвэр урт", value: `${fmt(netMeters)} м` },
        { label: `Нөөц +${fmt(r, 1)}%`, value: `${fmt(totalMeters - netMeters)} м` },
        { label: "Уяа / хавчаар", value: `≈ ${fmt(ties, 0)} ш` },
      ];
    }
  } else {
    const lengthNum = parseFloat(length);
    const countNum = parseInt(count, 10);
    isValid = match && lengthNum > 0 && countNum > 0;
    if (isValid) {
      // Полимер арматурыг ган арматурын оронд 1:1 тавина → нийт метр ижил
      totalMeters = lengthNum * countNum;
      details = [{ label: "Ширхэг", value: `${fmt(countNum, 0)} ш × ${fmt(lengthNum)} м` }];
    }
  }

  // Худалдан авах метрийг бүхэл тоо руу дээш тоймлоно
  const orderMeters = Math.ceil(totalMeters);
  const totalPrice = pricePerMeter !== null && isValid ? orderMeters * pricePerMeter : null;

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      {/* ---- Оролт ---- */}
      <form
        className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3"
        onSubmit={(e) => e.preventDefault()} // Enter дарахад хуудас дахин ачаалахаас сэргийлнэ
      >
        {/* Горим сонгох */}
        <div className="inline-flex rounded-lg bg-zinc-100 p-1" role="tablist" aria-label="Тооцоолох арга">
          {[
            { id: "area", label: "Талбайгаар" },
            { id: "count", label: "Ширхгээр" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={mode === t.id}
              onClick={() => setMode(t.id)}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                mode === t.id ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <h2 className="mt-6 text-xl font-bold text-zinc-900">
          {mode === "area" ? "Суурь / шалны хэмжээ" : "Ган арматурын мэдээлэл"}
        </h2>
        <p className="mt-1 text-sm text-zinc-500">
          {mode === "area"
            ? "Цутгах талбайн хэмжээ, торын алхмыг оруулбал хэрэгтэй арматурыг тооцно."
            : "Төсөлд тань орох ган арматурын урт, тоог оруулна уу."}
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <Field label="Ган арматурын диаметр" htmlFor="steel">
            <select
              id="steel"
              value={steelDiameter}
              onChange={(e) => setSteelDiameter(e.target.value)}
              className={inputClass}
            >
              {equivalents.map((e) => (
                <option key={e.steel} value={e.steel}>
                  ⌀{e.steel} мм
                </option>
              ))}
            </select>
          </Field>

          {mode === "area" ? (
            <>
              <NumberField id="areaLength" label="Урт (м)" value={areaLength} onChange={setAreaLength} step="0.1" />
              <NumberField id="areaWidth" label="Өргөн (м)" value={areaWidth} onChange={setAreaWidth} step="0.1" />
              <Field label="Торын алхам (см)" htmlFor="spacing">
                <select id="spacing" value={spacing} onChange={(e) => setSpacing(e.target.value)} className={inputClass}>
                  {["10", "15", "20", "25", "30"].map((v) => (
                    <option key={v} value={v}>
                      {v} см
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Давхарга" htmlFor="layers">
                <select id="layers" value={layers} onChange={(e) => setLayers(e.target.value)} className={inputClass}>
                  <option value="1">1 давхарга (доод)</option>
                  <option value="2">2 давхарга (доод + дээд)</option>
                </select>
              </Field>
              <NumberField
                id="reserve"
                label="Нөөц (%)"
                value={reserve}
                onChange={setReserve}
                step="1"
                hint="Залгаасны давхардал, хаягдал"
              />
            </>
          ) : (
            <>
              <NumberField id="length" label="Нэг ширхэгийн урт (м)" value={length} onChange={setLength} step="0.1" />
              <NumberField id="count" label="Ширхгийн тоо" value={count} onChange={setCount} step="1" numeric />
            </>
          )}
        </div>

        {!isValid && (
          <p className="mt-4 rounded-md bg-red-50 px-4 py-2 text-sm text-red-700" role="alert">
            {mode === "area"
              ? "Урт, өргөн 0-ээс их, торын алхам талбайн хэмжээнээс бага байх ёстой."
              : "Урт болон ширхгийн тоо 0-ээс их байх ёстой."}
          </p>
        )}

        <p className="mt-6 text-xs leading-relaxed text-zinc-500">
          * Тооцоо нь ойролцоо. Дүйцэх диаметр нь суналтын бат бөхийн харьцаанд үндэслэсэн. Даац их шаардлагатай
          хийцэд инженерийн тооцоо хийлгэнэ үү. Полимер арматурыг нугалж болохгүй — булан, залгаас дээр шулуун
          арматурыг давхардуулан тавьж уяна (нөөц хувьд үүнийг тооцсон).
        </p>
      </form>

      {/* ---- Үр дүн ---- */}
      <div className="rounded-xl bg-zinc-900 bg-grid p-6 text-white sm:p-8 lg:col-span-2" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Үр дүн</p>

        <div className="mt-4">
          <p className="text-sm text-zinc-400">Ижил бат бөхтэй полимер арматур</p>
          <p className="text-6xl font-extrabold tracking-tight text-accent">
            ⌀{match ? match.polymer : "—"}
            <span className="ml-1 text-2xl text-zinc-400">мм</span>
          </p>
          <p className="mt-1 text-sm text-zinc-400">⌀{steelDiameter} мм ган арматурын оронд</p>
        </div>

        <dl className="mt-8 space-y-4 border-t border-zinc-700 pt-6">
          <ResultRow label="Нийт урт" value={isValid ? `${fmt(orderMeters, 0)} м` : "—"} big />
          {details.map((d) => (
            <ResultRow key={d.label} label={d.label} value={d.value} />
          ))}
          <ResultRow
            label="1 метрийн үнэ"
            value={pricePerMeter !== null ? `${fmt(pricePerMeter, 0)} ₮` : "[ҮНЭ]"}
          />
          <ResultRow
            label="Нийт үнэ (ойролцоо)"
            value={totalPrice !== null ? `${fmt(totalPrice, 0)} ₮` : "[ҮНЭ]"}
            big={totalPrice !== null}
          />
        </dl>

        {/* Тооцооны үр дүнг contact форм руу дамжуулна */}
        <Link
          href={
            isValid
              ? `/contact?diameter=${match.polymer}&amount=${encodeURIComponent(`${fmt(orderMeters, 0)} м`)}`
              : "/contact"
          }
          className="mt-8 block rounded-md bg-accent px-6 py-3.5 text-center font-semibold text-white transition-colors hover:bg-accent-dark"
        >
          Энэ хэмжээгээр үнийн санал авах
        </Link>
      </div>
    </div>
  );
}

// Tailwind классыг давтахгүйн тулд хувьсагчид хадгалав
const inputClass =
  "mt-1.5 block w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-zinc-900 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

function Field({ label, htmlFor, hint, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-zinc-700">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-zinc-400">{hint}</p>}
    </div>
  );
}

function NumberField({ id, label, value, onChange, step, numeric = false, hint }) {
  return (
    <Field label={label} htmlFor={id} hint={hint}>
      <input
        id={id}
        type="number"
        inputMode={numeric ? "numeric" : "decimal"}
        min="0"
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </Field>
  );
}

function ResultRow({ label, value, big = false }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-sm text-zinc-400">{label}</dt>
      <dd className={big ? "text-2xl font-bold text-white" : "font-semibold text-zinc-200"}>{value}</dd>
    </div>
  );
}
