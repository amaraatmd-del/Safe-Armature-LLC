import faq from "@/data/faq.json";
import PageHeader from "@/components/PageHeader";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Түгээмэл асуулт — полимер арматурыг нугалж, гагнаж болох уу?",
  description:
    "Полимер (шилэн, композит) арматурын талаарх түгээмэл асуулт: нугалах, гагнах, хүйтэнд тэсвэрлэх, огтлох, диаметр сонгох.",
  path: "/faq",
  keywords: ["полимер арматур нугалах", "шилэн арматур гагнах"],
});

// FAQPage бүтэцтэй өгөгдөл (JSON-LD) — Google хайлтад асуулт-хариултыг шууд харуулах боломж олгоно.
// Placeholder хариултыг оруулахгүй (баталгаагүй мэдээлэл Google-д очих ёсгүй).
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq
    .filter((f) => !f.answer.startsWith("[ХАРИУЛТ ОРУУЛАХ"))
    .map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <PageHeader
        eyebrow="Түгээмэл асуулт"
        title="Асуулт, хариулт"
        description="Полимер арматурын талаар хамгийн их асуудаг асуултууд."
      />

      <section className="bg-zinc-50 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={faq} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
