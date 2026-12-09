import data from "@/data/production.json";
import PageHeader from "@/components/PageHeader";
import PhotoSlot from "@/components/PhotoSlot";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import { CheckIcon } from "@/components/Icons";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Үйлдвэрлэл — полимер арматурын үйлдвэр",
  description:
    "Сейф Арматур ХХК полимер (шилэн мяндас) арматурыг өөрийн үйлдвэрт үйлдвэрлэдэг. Үйлдвэрлэлийн үе шат, хүчин чадал, чанарын хяналт.",
  path: "/production",
  keywords: ["полимер арматурын үйлдвэр", "шилэн арматур үйлдвэрлэл", "монголд үйлдвэрлэсэн арматур"],
});

export default function ProductionPage() {
  const { intro, capacity, steps, quality, gallery } = data;

  return (
    <>
      <PageHeader
        eyebrow="Үйлдвэрлэл"
        title="Манай үйлдвэр"
        description="Түүхий эдээс бэлэн арматур хүртэл — бүх шат дамжлагыг өөрсдөө хийдэг."
      />

      {/* Танилцуулга */}
      <section className="overflow-x-clip py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal from="left">
            <PhotoSlot src={intro.image} alt="Сейф Арматурын үйлдвэр" sizes="(min-width: 1024px) 600px, 100vw" className="aspect-[4/3] rounded-xl" />
          </Reveal>
          <Reveal from="right" delay={150}>
            <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">{intro.title}</h2>
            <p className="mt-5 max-w-lg text-zinc-600">{intro.text}</p>
          </Reveal>
        </div>
      </section>

      {/* Хүчин чадал */}
      <section className="bg-ink py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase italic tracking-[0.2em] text-white/70">
            <span className="h-4 w-1 bg-accent" />
            Хүчин чадал
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">Үйлдвэрийн хүчин чадал</h2>
          <dl className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {capacity.map((c, i) => (
              <Reveal key={c.label} delay={i * 100} className="flex flex-col-reverse rounded-xl bg-ink-2 px-6 py-8">
                <dt className="mt-3 text-sm text-white/60">{c.label}</dt>
                <dd className="font-display text-4xl font-semibold">
                  {c.value}
                  <span className="ml-1.5 text-base font-medium text-accent">{c.unit}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Үйлдвэрлэлийн үе шат */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">Хэрхэн үйлдвэрлэдэг вэ?</h2>
            <p className="mt-4 text-zinc-600">Полимер арматур үйлдвэрлэлийн үндсэн үе шатууд.</p>
          </div>
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 3) * 120} className="relative rounded-xl border border-line bg-white p-7">
                <span className="font-display text-5xl font-semibold text-accent/25">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-xl font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Чанарын хяналт */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase italic tracking-[0.2em] text-zinc-500">
              <span className="h-4 w-1 bg-accent" />
              Чанар
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-navy sm:text-4xl">Чанарын хяналт</h2>
            <p className="mt-4 max-w-md text-zinc-600">Үйлдвэрээс гарах арматур бүр шалгалт давж байж хэрэглэгчид очдог.</p>
          </div>
          <ul className="space-y-4">
            {quality.map((q, i) => (
              <Reveal as="li" key={q} from="right" delay={i * 120} className="flex items-start gap-4 rounded-xl bg-white p-5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-white">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span className="pt-1 text-navy">{q}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Зургийн цомог */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">Үйлдвэрийн зургууд</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, i) => (
              <Reveal as="figure" key={g.caption} delay={(i % 3) * 120}>
                <PhotoSlot src={g.image} alt={g.caption} sizes="(min-width: 1024px) 400px, 100vw" className="aspect-[4/3] rounded-xl" />
                <figcaption className="mt-3 text-sm text-zinc-600">{g.caption}</figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
