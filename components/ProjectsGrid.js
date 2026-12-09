"use client";
// Төслүүдийн жагсаалт — дээр нь төрлөөр шүүх товчнууд. Өгөгдөл: data/projects.json

import { useState } from "react";
import PhotoSlot from "./PhotoSlot";
import Reveal from "./Reveal";
import { MapPinIcon } from "./Icons";

export default function ProjectsGrid({ projects }) {
  const types = ["Бүгд", ...new Set(projects.map((p) => p.type))];
  const [active, setActive] = useState("Бүгд");
  const shown = active === "Бүгд" ? projects : projects.filter((p) => p.type === active);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Төслийн төрөл">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={active === t}
            onClick={() => setActive(t)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              active === t ? "border-navy bg-navy text-white" : "border-line text-zinc-700 hover:border-accent hover:text-accent"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <Reveal as="article" key={p.id} delay={(i % 3) * 120} className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white">
            <div className="relative">
              <PhotoSlot src={p.image} alt={p.title} sizes="(min-width: 1024px) 400px, 100vw" className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.03]" />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy shadow-sm">
                {p.type}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                <MapPinIcon className="h-3.5 w-3.5 text-accent" />
                {p.location} · {p.year}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-navy">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{p.description}</p>
              <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4">
                <div>
                  <dt className="text-xs text-zinc-500">Арматур</dt>
                  <dd className="font-display font-semibold text-navy">{p.meters}</dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">Диаметр</dt>
                  <dd className="font-display font-semibold text-navy">{p.diameter}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
