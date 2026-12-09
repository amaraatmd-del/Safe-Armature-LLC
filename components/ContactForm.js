"use client";
// Форм нь хэрэглэгчийн оролт, илгээх үйлдэлтэй тул client компонент.

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import data from "@/data/products.json";
import { CheckIcon } from "./Icons";

export default function ContactForm() {
  // URL-аас урьдчилан бөглөх утгууд: /contact?diameter=6&amount=600 м
  // (бүтээгдэхүүний карт, тооцоолуураас ирэхэд ашиглагдана)
  const params = useSearchParams();
  const presetDiameter = params.get("diameter") || "";
  const presetAmount = params.get("amount") || "";

  // Формын бүх талбарыг нэг объектод хадгална
  const [form, setForm] = useState({
    name: "",
    phone: "",
    diameter: (data.products.some((p) => String(p.diameter) === presetDiameter) || presetDiameter === "mesh") ? presetDiameter : "",
    amount: presetAmount,
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Аль ч талбар өөрчлөгдөхөд энэ нэг функц ажиллана: input-ийн name-ээр нь ялгана
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined })); // засахад алдааг арилгана
  };

  // Энгийн шалгалт (validation)
  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Нэрээ оруулна уу.";
    // Утас: зөвхөн тоо, зай, +, - зөвшөөрнө, хамгийн багадаа 8 орон
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 8) next.phone = "Утасны дугаараа зөв оруулна уу (8+ орон).";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // браузерын анхдагч илгээлт (хуудас дахин ачаалах)-ыг зогсооно
    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    // TODO: Дараа нь энд API руу илгээнэ (жишээ нь: fetch("/api/quote", { method: "POST", ... }))
    console.log("Үнийн саналын хүсэлт:", form);
    setSubmitted(true);
  };

  // Амжилттай илгээсний дараах дэлгэц
  if (submitted) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center" role="status">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-600 text-white">
          <CheckIcon className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-zinc-900">Хүсэлт амжилттай илгээгдлээ!</h2>
        <p className="mt-2 text-zinc-600">
          Баярлалаа, {form.name}. Бид удахгүй {form.phone} дугаарт холбогдож үнийн санал хүргүүлнэ.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm({ name: "", phone: "", diameter: "", amount: "", message: "" });
            setSubmitted(false);
          }}
          className="mt-6 rounded-md border border-zinc-300 bg-white px-5 py-2.5 font-semibold text-zinc-800 hover:bg-zinc-50"
        >
          Шинэ хүсэлт илгээх
        </button>
      </div>
    );
  }

  return (
    // noValidate — браузерын өөрийн (англи) алдааны мессежийг унтрааж, өөрсдийн монгол мессежийг харуулна
    <form onSubmit={handleSubmit} noValidate className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-xl font-bold text-zinc-900">Үнийн санал авах</h2>
      <p className="mt-1 text-sm text-zinc-500">
        <span className="text-accent">*</span> тэмдэгтэй талбарыг заавал бөглөнө.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Нэр" name="name" required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            className={inputClass(errors.name)}
            placeholder="Таны нэр"
          />
        </Field>

        <Field label="Утас" name="phone" required error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={form.phone}
            onChange={handleChange}
            className={inputClass(errors.phone)}
            placeholder="9911 2233"
          />
        </Field>

        <Field label="Бүтээгдэхүүн" name="diameter">
          <select id="diameter" name="diameter" value={form.diameter} onChange={handleChange} className={inputClass()}>
            <option value="">Сонгох / мэдэхгүй</option>
            {data.products.map((p) => (
              <option key={p.id} value={p.diameter}>
                ⌀{p.diameter} мм (ган ⌀{p.steelEquivalent} мм-тэй дүйцнэ)
              </option>
            ))}
            <option value="mesh">
              Бэлэн тор {data.mesh.length}×{data.mesh.width} м
            </option>
          </select>
        </Field>

        <Field label="Хэмжээ" name="amount">
          <input
            id="amount"
            name="amount"
            type="text"
            value={form.amount}
            onChange={handleChange}
            className={inputClass()}
            placeholder="Жишээ: 500 м эсвэл 100 ширхэг"
          />
        </Field>

        <div className="sm:col-span-2">
          <Field label="Тайлбар" name="message">
            <textarea
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              className={inputClass()}
              placeholder="Төслийн төрөл (суурь, зам, хашаа...), хүргэлтийн хаяг, бусад мэдээлэл"
            />
          </Field>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-md bg-accent px-6 py-3.5 font-semibold text-white transition-colors hover:bg-accent-dark sm:w-auto"
      >
        Илгээх
      </button>
    </form>
  );
}

// Алдаатай талбарын хүрээг улаан болгоно
const inputClass = (error) =>
  `mt-1.5 block w-full rounded-md border bg-white px-3 py-2.5 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 ${
    error ? "border-red-400 focus:ring-red-200" : "border-zinc-300 focus:border-accent focus:ring-accent/30"
  }`;

function Field({ label, name, required, error, children }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-zinc-700">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
