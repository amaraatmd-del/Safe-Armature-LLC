import { site } from "@/lib/site";
import Reveal from "./Reveal";

// Hero-гийн дараах танилцуулга: зүүн талд гарчиг, баруун талд тайлбар, доор нь саарал хайрцагт тоонууд.
// АНХААР: зөвхөн баталгаатай тоо бичнэ. Борлуулсан метр зэрэг тоо гарвал энд нэмж болно.
const stats = [
  { value: "2.5–3", unit: "×", label: "Ган арматураас илүү суналтын бат бөх" },
  { value: "6 = 8", unit: "мм", label: "6 мм полимер = 8 мм ган арматур" },
  { value: "0", unit: "%", label: "Зэврэлт — ус, давс, химид" },
  { value: "4–16", unit: "мм", label: "Диаметрийн сонголт" },
  { value: String(site.foundedYear), unit: "он", label: "Үйлдвэрлэл эхэлсэн" },
];

export default function IntroStats() {
  return (
    <section id="intro" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <h2 className="font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
            Полимер арматурын салбарт
            <br />
            {site.yearsInBusiness} дахь жилдээ
          </h2>
          <p className="max-w-xl text-zinc-600 lg:pt-2">
            Шилэн мяндас полимер арматурыг өөрсдөө үйлдвэрлэж, барилгын суурь, зам, хашаа, хүлэмжийн бетон хийцэд
            нийлүүлдэг. Зэврэлтгүй, удаан эдэлгээтэй суурийг хамтдаа бүтээе.
          </p>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="flex flex-col-reverse justify-end rounded-xl bg-cream px-5 py-8 text-center">
              <dt className="mt-3 text-xs leading-snug text-zinc-500 sm:text-sm">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-navy sm:text-4xl">
                {s.value}
                <span className="ml-1 text-base font-medium text-accent">{s.unit}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
