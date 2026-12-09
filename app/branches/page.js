import data from "@/data/branches.json";
import PageHeader from "@/components/PageHeader";
import BranchCard from "@/components/BranchCard";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Борлуулалтын салбарууд",
  description: "Полимер арматур худалдан авах борлуулалтын салбаруудын хаяг, утас, ажлын цаг.",
  path: "/branches",
  keywords: ["полимер арматур хаана зарна", "арматурын дэлгүүр", "салбар"],
});

export default function BranchesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Салбарууд"
        title="Борлуулалтын салбарууд"
        description="Хамгийн ойр салбартаа очиж полимер арматураа аваарай. Үлдэгдэл, үнийг утсаар урьдчилан лавлаж болно."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {data.branches.map((b, i) => (
            <Reveal key={b.id} delay={(i % 3) * 120} className="h-full">
              <BranchCard branch={b} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
