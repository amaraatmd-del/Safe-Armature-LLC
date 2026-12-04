import PageHeader from "@/components/PageHeader";
import ComparisonTable from "@/components/ComparisonTable";
import CtaBanner from "@/components/CtaBanner";
import data from "@/data/products.json";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Полимер ба ган арматурын харьцуулалт",
  description:
    "Шилэн (композит) полимер арматурыг ган арматуртай бат бөх, зэврэлт, жин, дүйцэх диаметрээр харьцуулав.",
  path: "/comparison",
  keywords: ["ган арматур", "арматур харьцуулалт"],
});

export default function ComparisonPage() {
  return (
    <>
      <PageHeader
        eyebrow="Харьцуулалт"
        title="Полимер арматур ба ган арматур"
        description="Суналтын бат бөх нь 2.5–3 дахин их тул ижил даацад жижиг диаметр хангалттай."
      />

      <ComparisonTable showHeading={false} />

      {/* Дүйцэх диаметрийн хүснэгт — products.json-ийн equivalents-оос */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-zinc-900 sm:text-3xl">Дүйцэх диаметр</h2>
          <p className="mt-2 text-zinc-600">Ижил бат бөхтэй байхаар сонгох диаметр (мм).</p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {data.equivalents.map((e) => (
              <div key={e.steel} className="rounded-xl border border-zinc-200 p-5">
                <p className="text-sm text-zinc-500">Ган ⌀{e.steel} мм</p>
                <p className="mt-1 text-3xl font-extrabold text-zinc-900">
                  → <span className="text-accent">⌀{e.polymer}</span>
                  <span className="ml-1 text-base font-bold text-zinc-500">мм</span>
                </p>
                <p className="text-xs text-zinc-500">полимер</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
