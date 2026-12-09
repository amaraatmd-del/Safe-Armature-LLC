import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowRightIcon } from "./Icons";
import Reveal from "./Reveal";

// "Бидний тухай" — бүтэн өргөнтэй зураг дээр текст (бараан градиенттэй)
export default function AboutBand() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src="/images/foundation.jpg"
        alt="Модон хэвэнд тавьсан шулуун полимер арматурын тор — байшингийн суурь"
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />

      <Reveal from="left" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase italic tracking-[0.2em] text-white/80">
          <span className="h-4 w-1 bg-accent" />
          Бидний тухай
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold sm:text-5xl">Бидний зорилго</h2>
        <p className="mt-5 max-w-xl text-white/80">
          {site.name} нь {site.foundedYear} оноос хойш шилэн мяндас полимер арматур үйлдвэрлэж байна. Зэврэлтээс
          болж суурь, бетон хийц хагарч эвдрэхээс сэргийлж, удаан эдэлгээтэй барилга бүтээхэд хувь нэмрээ оруулах нь
          бидний зорилго.
        </p>
        <Link
          href="/production"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold transition-colors hover:bg-accent-dark"
        >
          Цааш үзэх
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </Reveal>
    </section>
  );
}
