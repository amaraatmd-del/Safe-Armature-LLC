import PageHeader from "@/components/PageHeader";
import Calculator from "@/components/Calculator";
import { pageMetadata } from "@/lib/seo";

// АНХААР: metadata-г зөвхөн SERVER компонентоос export хийж болно.
// Тиймээс page.js нь server хэвээр, харин интерактив хэсэг нь тусдаа "use client" компонент (Calculator) байна.
export const metadata = pageMetadata({
  title: "Арматурын тооцоолуур — хэдэн метр арматур хэрэгтэй вэ?",
  description:
    "Суурь, шалны урт, өргөн, торын алхам, давхаргаа оруулж хэдэн метр полимер арматур хэрэгтэйг шууд тооцоол.",
  path: "/calculator",
  keywords: ["арматур тооцоолуур", "арматур тооцоо"],
});

export default function CalculatorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Тооцоолуур"
        title="Арматурын тооцоолуур"
        description="Урт, өргөн, алхам, давхаргаа оруулахад хэдэн метр арматур хэрэгтэйг шууд гаргана."
      />
      <section className="bg-zinc-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Calculator />
        </div>
      </section>
    </>
  );
}
