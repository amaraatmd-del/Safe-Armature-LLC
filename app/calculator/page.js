import PageHeader from "@/components/PageHeader";
import Calculator from "@/components/Calculator";
import { pageMetadata } from "@/lib/seo";

// АНХААР: metadata-г зөвхөн SERVER компонентоос export хийж болно.
// Тиймээс page.js нь server хэвээр, харин интерактив хэсэг нь тусдаа "use client" компонент (Calculator) байна.
export const metadata = pageMetadata({
  title: "Арматурын тооцоолуур — ган арматурыг полимероор солих",
  description:
    "Ган арматурын диаметр, урт, тоог оруулж ижил бат бөхтэй полимер (шилэн, композит) арматурын диаметр, нийт метрийг тооцоол.",
  path: "/calculator",
  keywords: ["арматур тооцоолуур", "арматур тооцоо"],
});

export default function CalculatorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Тооцоолуур"
        title="Арматурын тооцоолуур"
        description="Ган арматурын оронд ямар диаметртэй полимер арматур, хэдэн метр хэрэгтэйг тооцоолно."
      />
      <section className="bg-zinc-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Calculator />
        </div>
      </section>
    </>
  );
}
