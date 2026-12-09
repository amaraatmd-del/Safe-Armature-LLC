import data from "@/data/projects.json";
import PageHeader from "@/components/PageHeader";
import ProjectsGrid from "@/components/ProjectsGrid";
import CtaBanner from "@/components/CtaBanner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Төслүүд — манай арматураар хийгдсэн барилга",
  description: "Сейф Арматурын полимер арматураар хийгдсэн суурь, зам, хашаа, хүлэмж зэрэг төслүүд.",
  path: "/projects",
  keywords: ["полимер арматур төсөл", "шилэн арматур хэрэглэсэн барилга"],
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Төслүүд"
        title="Манай арматураар хийгдсэн төслүүд"
        description="Суурь, зам, хашаа, хүлэмж — полимер арматур маань хаана, хэрхэн ашиглагдаж байгааг үзээрэй."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsGrid projects={data.projects} />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
