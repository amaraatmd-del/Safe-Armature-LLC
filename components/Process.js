import Link from "next/link";

// Нүүр хуудасны "Хэрхэн захиалах вэ" хэсэг (цайвар дэвсгэр, дугаарласан алхмууд)
const steps = [
  { title: "Тооцоолох", text: "Тооцоолуураар хэрэгтэй диаметр, метрээ гаргана." },
  { title: "Үнийн санал", text: "Хэмжээгээ илгээхэд бид үнийн санал гаргана." },
  { title: "Үйлдвэрлэх", text: "Захиалсан диаметр, хэмжээгээр үйлдвэрлэнэ." },
  { title: "Нийлүүлэх", text: "Бэлэн арматурыг таны захиалгаар нийлүүлнэ." },
];

export default function Process() {
  return (
    <section className="relative overflow-hidden bg-cream py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Хэрхэн захиалах вэ</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-navy sm:text-5xl">
            Тооцооноос
            <br />
            суурь хүртэл
          </h2>
          <Link
            href="/calculator"
            className="mt-8 inline-flex items-center gap-2 rounded-md border border-navy/30 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-navy transition-colors hover:border-accent hover:text-accent"
          >
            Тооцоолуур нээх
          </Link>
        </div>

        <ol className="relative grid gap-10 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4 lg:gap-6">
          {/* Алхмуудыг холбосон тасархай шугам (компьютерт) */}
          <span className="absolute left-[12%] right-[12%] top-6 hidden border-t border-dashed border-accent/50 lg:block" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-accent font-display text-lg text-white shadow-lg ring-8 ring-cream">
                0{i + 1}
              </span>
              <h3 className="mt-5 font-display text-xl text-navy">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-[14rem] text-sm leading-relaxed text-zinc-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
