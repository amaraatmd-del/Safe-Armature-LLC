// Хэсэг бүрийн гарчгийг нэг загвараар харуулах дахин ашиглагдах компонент
export default function SectionHeading({ eyebrow, title, description, center = false, dark = false }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`flex items-center gap-2 text-xs font-semibold uppercase italic tracking-[0.2em] text-zinc-500 ${center ? "justify-center" : ""}`}>
          <span className="h-4 w-1 bg-accent" />
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-3 font-display text-3xl font-semibold sm:text-4xl ${dark ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {description && <p className={`mt-4 text-lg ${dark ? "text-zinc-400" : "text-zinc-600"}`}>{description}</p>}
    </div>
  );
}
