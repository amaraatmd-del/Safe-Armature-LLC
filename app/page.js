import Hero from "@/components/Hero";
import IntroStats from "@/components/IntroStats";
import AboutBand from "@/components/AboutBand";
import FeatureRows from "@/components/FeatureRows";
import ProductRow from "@/components/ProductRow";
import MeshSection from "@/components/MeshSection";
import ApplicationsCarousel from "@/components/ApplicationsCarousel";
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
      <IntroStats />
      <AboutBand />
      <FeatureRows />
      <ProductRow />
      <MeshSection />
      <ApplicationsCarousel />
      <CtaBanner />
    </>
  );
}
