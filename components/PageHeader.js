// Дотоод хуудсуудын (Бүтээгдэхүүн, FAQ гэх мэт) дээд гарчгийн хэсэг
export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="bg-ink bg-grid text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>}
        <h1 className="mt-3 font-display text-4xl sm:text-6xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-lg text-zinc-300">{description}</p>}
      </div>
    </section>
  );
}
