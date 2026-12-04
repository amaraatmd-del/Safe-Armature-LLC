import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { PhoneIcon, MapPinIcon, MailIcon, ClockIcon } from "@/components/Icons";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Холбоо барих — үнийн санал авах",
  description:
    "Полимер арматур (шилэн, композит арматур)-ын үнийн санал авах. Диаметр, хэмжээгээ илгээгээрэй.",
  path: "/contact",
  keywords: ["полимер арматур захиалах", "арматур үнийн санал"],
});

const contacts = [
  { icon: PhoneIcon, label: "Утас", value: site.phone },
  { icon: MailIcon, label: "Имэйл", value: site.email },
  { icon: MapPinIcon, label: "Хаяг", value: site.address },
  { icon: ClockIcon, label: "Ажлын цаг", value: site.workHours },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Холбоо барих"
        title="Үнийн санал авах"
        description="Формыг бөглөх эсвэл утсаар холбогдоорой. Бид хурдан хариу өгнө."
      />

      <section className="bg-zinc-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="lg:col-span-2">
            {/*
              ContactForm нь useSearchParams() ашигладаг (URL-ын ?diameter=... уншина).
              Next.js-д үүнийг <Suspense>-ээр ороох шаардлагатай, эс тэгвээс build алдаа гарна.
            */}
            <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-white" />}>
              <ContactForm />
            </Suspense>
          </div>

          {/* Хажуугийн холбоо барих мэдээлэл */}
          <aside className="h-fit rounded-xl bg-zinc-900 bg-grid p-6 text-white sm:p-8">
            <h2 className="text-xl font-bold">Холбоо барих мэдээлэл</h2>
            <ul className="mt-6 space-y-5">
              {contacts.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-zinc-400">{label}</p>
                    <p className="font-semibold">{value}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Газрын зургийн placeholder — Google Maps iframe-ээр солино */}
            <div className="mt-8 grid aspect-video place-items-center rounded-lg border border-dashed border-zinc-600 text-sm text-zinc-500">
              [ГАЗРЫН ЗУРАГ]
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
