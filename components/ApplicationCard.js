import { ImageIcon } from "./Icons";

// Хэрэглээний нэг чиглэлийн карт (зураг нь одоохондоо placeholder)
export default function ApplicationCard({ item }) {
  return (
    <article className="overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-lg">
      {/*
        ЗУРГИЙН PLACEHOLDER.
        Жинхэнэ зураг бэлэн болохоор public/images/applications/{item.id}.jpg гэж хадгалаад
        энэ div-ийг next/image-ийн <Image src=... alt=... fill /> болгож солино.
        АНХААР: зурагт арматур нугалсан, дэгээтэй харагдах ёсгүй!
      */}
      <div className="relative flex aspect-[4/3] flex-col items-center justify-center gap-2 bg-zinc-100 bg-grid-light text-zinc-400">
        <ImageIcon className="h-10 w-10" />
        <span className="text-xs font-medium uppercase tracking-wider">Зураг: {item.title}</span>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-zinc-900">{item.title}</h3>
          <span className="shrink-0 rounded-full bg-accent-light px-2.5 py-1 text-xs font-semibold text-accent">
            ⌀ {item.diameters}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.description}</p>
      </div>
    </article>
  );
}
