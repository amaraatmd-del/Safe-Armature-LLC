import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import ProductShowcase from "@/components/ProductShowcase";
import UseCases from "@/components/UseCases";
import Process from "@/components/Process";
import ComparisonTable from "@/components/ComparisonTable";
import CtaBanner from "@/components/CtaBanner";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMetadata({
    title: `${site.name} — Полимер арматур, шилэн арматур`,
    description:
      "Шилэн мяндас полимер арматур (композит арматур): ган арматураас 2.5–3 дахин бат бөх, зэврэхгүй. 6 мм полимер = 8 мм ган. 2018 оноос хойш.",
    path: "/",
  }),
  // Нүүр хуудсанд template ("| Сейф Арматур") давхар залгагдахаас сэргийлж absolute ашиглана
  title: { absolute: `${site.name} — Полимер арматур, шилэн арматур` },
};

// Нүүр хуудас: хэсгүүдийг дарааллаар нь угсарна
export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ProductShowcase />
      <UseCases />
      <Process />
      <ComparisonTable showLink />
      <CtaBanner />
    </>
  );
}
