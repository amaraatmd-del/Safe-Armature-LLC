// Дотоод хуудсуудын (Бүтээгдэхүүн, FAQ гэх мэт) дээд гарчгийн хэсэг — цайвар, зүүн талд гарчиг, баруун талд тайлбар
export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="border-b border-line bg-cream">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:items-end lg:px-8">
        <div>
          {eyebrow && (
            <p className="flex items-center gap-2 text-xs font-semibold uppercase italic tracking-[0.2em] text-zinc-500">
              <span className="h-4 w-1 bg-accent" />
              {eyebrow}
            </p>
          )}
          <h1 className="mt-4 font-display text-3xl font-semibold text-navy sm:text-5xl">{title}</h1>
        </div>
        {description && <p className="max-w-xl text-zinc-600 lg:justify-self-end lg:text-right">{description}</p>}
      </div>
    </section>
  );
}
