import { site } from "@/lib/site";
import { StrengthIcon, ClockIcon, RulerIcon, ShieldIcon } from "./Icons";

// Hero-гийн доод хэсэгт давхцаж байрлах тоон үзүүлэлтийн самбар
const stats = [
  { icon: StrengthIcon, value: "2.5–3x", label: "Ган арматураас бат бөх" },
  { icon: ClockIcon, value: `${site.yearsInBusiness} жил`, label: `${site.foundedYear} оноос хойш` },
  { icon: RulerIcon, value: "6 = 8", label: "6 мм полимер = 8 мм ган" },
  { icon: ShieldIcon, value: "0%", label: "Зэврэлт" },
];

export default function Stats() {
  return (
    <section className="relative z-10 -mt-16 bg-[linear-gradient(to_bottom,transparent_50%,var(--color-cream)_50%)] px-4 sm:px-6 lg:px-8">
      <dl className="mx-auto bg-ink-2/95 backdrop-blur grid max-w-6xl grid-cols-2 gap-y-8 rounded-2xl border border-white/10 px-4 py-8 text-white shadow-2xl lg:grid-cols-4 lg:divide-x lg:divide-white/10">
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-center gap-4 px-4 lg:justify-center">
            <Icon className="h-9 w-9 shrink-0 text-accent" />
            {/* flex-col-reverse: HTML-д <dt> эхэлж бичигдсэн ч дэлгэцэнд тоо нь дээр харагдана */}
            <div className="flex flex-col-reverse">
              <dt className="text-xs text-zinc-400 sm:text-sm">{label}</dt>
              <dd className="font-display text-3xl text-accent sm:text-4xl">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
