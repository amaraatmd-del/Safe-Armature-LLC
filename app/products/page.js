import Link from "next/link";
import data from "@/data/products.json";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import CtaBanner from "@/components/CtaBanner";
import MeshSection from "@/components/MeshSection";
import { CalculatorIcon } from "@/components/Icons";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Бүтээгдэхүүн — полимер арматурын диаметрүүд",
  description:
    "4–16 мм шилэн мяндас полимер арматур, 3×1 м бэлэн полимер тор. Диаметр бүрийн ган арматуртай дүйцэл, хэрэглээ. Композит арматурын үнийн санал авах.",
  path: "/products",
  keywords: ["полимер арматур үнэ", "арматурын диаметр", "полимер тор", "бэлэн тор", "сетка"],
});

// Server компонент: JSON-ийг build үед уншаад HTML болгоно (хурдан, SEO-д сайн)
export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Бүтээгдэхүүн"
        title="Полимер арматурын диаметрүүд"
        description="Диаметр бүр ган арматурын аль хэмжээтэй дүйцэхийг харж, төсөлдөө тохирохыг сонгоорой."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Тооцоолуур руу чиглүүлэх мөр */}
          <div className="mb-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-zinc-200 bg-zinc-50 p-5 sm:flex-row sm:items-center">
            <p className="flex items-center gap-3 text-zinc-700">
              <CalculatorIcon className="h-6 w-6 shrink-0 text-accent" />
              Талбайдаа хэдэн метр арматур хэрэгтэйг тооцоолох уу?
            </p>
            <Link
              href="/calculator"
              className="shrink-0 rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-accent"
            >
              Тооцоолуур нээх
            </Link>
          </div>

          {/* products.json-ийн бүтээгдэхүүн бүрээр карт үүсгэнэ. key — React-д элемент бүрийг ялгахад хэрэгтэй */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <p className="mt-10 text-sm text-zinc-500">
            * Полимер арматурыг нугалж болохгүй. Шулуун хэлбэрээр нийлүүлнэ.
          </p>
        </div>
      </section>

      <MeshSection />

      <CtaBanner />
    </>
  );
}
