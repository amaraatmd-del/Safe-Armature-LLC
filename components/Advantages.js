import SectionHeading from "./SectionHeading";
import { StrengthIcon, ShieldIcon, RulerIcon, BoltOffIcon } from "./Icons";

// Давуу талын картууд. Өгөгдлийг массив болгосноор карт нэмэх/хасахад хялбар.
const advantages = [
  {
    icon: StrengthIcon,
    title: "2.5–3 дахин бат бөх",
    text: "Суналтын бат бөх нь ган арматураас 2.5–3 дахин их.",
  },
  {
    icon: RulerIcon,
    title: "Жижиг диаметр хангалттай",
    text: "6 мм полимер арматур нь 8 мм ган арматуртай дүйцнэ. Материал бага орно.",
  },
  {
    icon: ShieldIcon,
    title: "Зэврэхгүй",
    text: "Ус, чийг, давс, химийн бодисын нөлөөнд зэврэхгүй тул бетон хагарахаас сэргийлнэ.",
  },
  {
    icon: BoltOffIcon,
    title: "Цахилгаан дамжуулахгүй",
    text: "Металл биш тул цахилгаан дамжуулахгүй, соронзон бус.",
  },
];

export default function Advantages() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Давуу тал"
          title="Яагаад полимер арматур гэж?"
          description="Шилэн мяндас полимер арматур нь уламжлалт ган арматурын оронд хэрэглэх орчин үеийн шийдэл."
        />

        {/* Responsive grid: утсанд 1, таблетад 2, компьютерт 4 багана */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-accent-light text-accent">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-zinc-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
