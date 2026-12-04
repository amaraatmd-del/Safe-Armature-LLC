// Хэсэг бүрийн гарчгийг нэг загвараар харуулах дахин ашиглагдах компонент
export default function SectionHeading({ eyebrow, title, description, center = false, dark = false }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>}
      <h2 className={`mt-3 font-display text-3xl sm:text-5xl ${dark ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {description && <p className={`mt-4 text-lg ${dark ? "text-zinc-400" : "text-zinc-600"}`}>{description}</p>}
    </div>
  );
}
