import Image from "next/image";
import { MapPinIcon, PhoneIcon, ClockIcon, ImageIcon, ArrowRightIcon } from "./Icons";

// Нэг салбарын карт: зураг (байхгүй бол хоосон байрлал), нэр, хаяг, утас, цаг, газрын зургийн холбоос.
// Өгөгдөл: data/branches.json
export default function BranchCard({ branch: b }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] bg-cream">
        {b.image ? (
          <Image src={b.image} alt={`${b.name} салбар`} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
        ) : (
          // Зураг оруулаагүй үед
          <div className="flex h-full flex-col items-center justify-center gap-2 text-zinc-400">
            <ImageIcon className="h-10 w-10" />
            <span className="text-xs font-medium uppercase tracking-wider">Зураг удахгүй</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">{b.city}</p>
        <h3 className="mt-2 font-display text-xl font-semibold text-navy">{b.name}</h3>

        <ul className="mt-5 flex-1 space-y-3 text-sm text-zinc-600">
          <li className="flex items-start gap-3">
            <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            {b.address}
          </li>
          <li className="flex items-start gap-3">
            <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            {b.phoneHref ? (
              <a href={b.phoneHref} className="hover:text-accent">
                {b.phone}
              </a>
            ) : (
              b.phone
            )}
          </li>
          <li className="flex items-start gap-3">
            <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            {b.hours}
          </li>
        </ul>

        {b.mapUrl && (
          <a
            href={b.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 self-start rounded-md border border-line px-4 py-2.5 text-sm font-medium text-navy transition-colors hover:border-accent hover:text-accent"
          >
            Газрын зураг
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  );
}
