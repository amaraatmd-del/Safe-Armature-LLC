import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";
import Reveal from "./Reveal";

// "Яагаад полимер арматур вэ?" — зураг, текст ээлжлэн байрлах мөрүүд.
// Мөр бүрийн доор жижиг "шошго / утга" үзүүлэлтүүд.
// Зургууд: public/images/ (манай видеоны кадрууд, 720×720). Томруулбал бүдгэрэх тул 560px-ээс томгүй харуулна.
// АНХААР: "[ТОО ОРУУЛАХ]" гэснийг баталгаатай тоогоор солино.
const rows = [
  {
    image: "/images/rust-vs-gfrp.jpg",
    alt: "Зэвэрсэн ган арматур ба зэврэхгүй полимер арматур",
    title: "Зэврэхгүй",
    text: "Ус, чийг, давс, химийн бодист зэврэхгүй. Ган арматур шиг зэвэрч томорч бетоныг хагалахгүй тул суурь, хучилт удаан эдэлгээтэй.",
    facts: [
      { label: "Зэврэлт", value: "0%" },
      { label: "Цахилгаан", value: "Дамжуулахгүй" },
      { label: "Соронзон", value: "Бус" },
    ],
    href: "/comparison",
  },
  {
    image: "/images/lab-test.jpg",
    alt: "Полимер арматурыг суналтын туршилтын машинд турших",
    title: "Ганаас 2.5–3 дахин бат бөх",
    text: "Суналтын бат бөх нь ган арматураас 2.5–3 дахин их. Тиймээс ижил бат бөхөд илүү нарийн диаметр хангалттай.",
    facts: [
      { label: "Суналтын бат бөх", value: "2.5–3×" },
      { label: "Дүйцэх диаметр", value: "6 мм = 8 мм" },
    ],
    href: "/comparison",
  },
  {
    image: "/images/weight.jpg",
    alt: "Ижил урттай ган ба полимер арматурыг жинлэж харьцуулах",
    title: "Хөнгөн, тээвэрлэхэд хялбар",
    text: "Ган арматураас хамаагүй хөнгөн тул тээвэрлэх, өргөх, талбай дээр ажиллахад хялбар, зардал хэмнэнэ.",
    facts: [
      { label: "1 м-ийн жин", value: "[ТОО ОРУУЛАХ]" },
      { label: "Тээвэрлэлт", value: "Хялбар" },
    ],
    href: "/products",
  },
  {
    image: "/images/site.jpg",
    alt: "Барилгын талбайд шулуун полимер арматурын тор тавьж буй ажилчид",
    title: "Барилгын талбайд",
    text: "Шулуун арматурыг тор хэлбэрээр тавьж, огтлолцол бүрт утас эсвэл хуванцар хавчаараар уяна. Нугалж, гагнахгүй — булан, залгаасыг давхардуулан холбоно.",
    facts: [
      { label: "Холболт", value: "Утас, хавчаар" },
      { label: "Нугалах", value: "Болохгүй" },
    ],
    href: "/applications",
  },
];

export default function FeatureRows() {
  return (
    <section className="overflow-x-clip bg-white pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl pt-20 text-center sm:pt-28">
          <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">Яагаад полимер арматур вэ?</h2>
          <p className="mt-4 text-zinc-600">
            Уламжлалт ган арматурын оронд хэрэглэх орчин үеийн шийдэл — гол давуу талууд.
          </p>
        </Reveal>

        <div className="mt-16 space-y-16 sm:space-y-24">
          {rows.map((r, i) => (
            <article key={r.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              {/* Зураг өөрийн талаасаа (зүүн/баруун), текст эсрэг талаасаа гарч ирнэ */}
              <Reveal
                from={i % 2 ? "right" : "left"}
                className={`relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-xl ${i % 2 ? "lg:order-2" : ""}`}
              >
                <Image src={r.image} alt={r.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              </Reveal>

              <Reveal from={i % 2 ? "left" : "right"} delay={150} className={i % 2 ? "lg:order-1" : ""}>
                <h3 className="font-display text-2xl font-semibold text-navy sm:text-3xl">{r.title}</h3>
                <p className="mt-4 max-w-lg text-zinc-600">{r.text}</p>

                <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-5">
                  {r.facts.map((f) => (
                    <div key={f.label} className="flex flex-col-reverse">
                      <dt className="text-xs text-zinc-500">{f.label}</dt>
                      <dd className="font-display text-lg font-semibold text-navy">{f.value}</dd>
                    </div>
                  ))}
                </dl>

                <Link
                  href={r.href}
                  className="mt-8 inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm font-medium text-navy transition-colors hover:border-accent hover:text-accent"
                >
                  Цааш үзэх
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </Reveal>
            </article>
          ))}
        </div>

        <div className="mt-20 border-y border-line py-5 text-center">
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-accent">
            Бүх бүтээгдэхүүн үзэх
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
