import applications from "@/data/applications.json";
import PageHeader from "@/components/PageHeader";
import ApplicationCard from "@/components/ApplicationCard";
import CtaBanner from "@/components/CtaBanner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Хэрэглээ — суурь, зам, хашаа, хүлэмж",
  description:
    "Полимер (шилэн, композит) арматурыг байшингийн суурь, зам талбай, хашаа, хүлэмж, чийгтэй орчны бетон хийцэд хэрэглэнэ.",
  path: "/applications",
  keywords: ["суурийн арматур", "хашааны арматур", "хүлэмжийн арматур"],
});

export default function ApplicationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Хэрэглээ"
        title="Хаана хэрэглэх вэ?"
        description="Зэврэхгүй, хөнгөн тул чийг, давс ихтэй орчинд ялангуяа тохиромжтой."
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {applications.map((item) => (
            <ApplicationCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
