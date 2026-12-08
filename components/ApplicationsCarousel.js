"use client";
// Хэрэглээний чиглэлүүд — бараан зурвас дээр хажуу тийш гүйдэг цайвар картууд (← → товчтой).
// Өгөгдөл: data/applications.json

import { useRef } from "react";
import Reveal from "./Reveal";
import Link from "next/link";
import applications from "@/data/applications.json";
import { HomeIcon, RoadIcon, FenceIcon, LeafIcon, GridIcon, DropIcon, ArrowRightIcon } from "./Icons";

const ICONS = { foundation: HomeIcon, road: RoadIcon, fence: FenceIcon, greenhouse: LeafIcon, floor: GridIcon, water: DropIcon };

export default function ApplicationsCarousel() {
  const trackRef = useRef(null);

  // Нэг картын өргөнөөр гүйлгэнэ
  const scroll = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("article");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 16), behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase italic tracking-[0.2em] text-white/70">
              <span className="h-4 w-1 bg-accent" />
              Хэрэглээ
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">Хэрэглээний чиглэл</h2>
            <p className="mt-3 text-sm text-white/70">Суурь, зам, хашаа, хүлэмж — чийг, давстай орчинд ч зэврэхгүй.</p>
          </div>
          <div className="hidden gap-3 sm:flex">
            <ArrowButton onClick={() => scroll(-1)} label="Өмнөх" flip />
            <ArrowButton onClick={() => scroll(1)} label="Дараах" />
          </div>
        </div>

        <div
          ref={trackRef}
          className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:px-0"
        >
          {applications.map((a, i) => {
            const Icon = ICONS[a.id] ?? HomeIcon;
            return (
              <Reveal
                as="article"
                from="right"
                delay={i * 120}
                key={a.id}
                className="flex w-[78%] shrink-0 snap-start flex-col rounded-xl bg-[#f7f7f5] p-7 text-navy sm:w-[46%] lg:w-[calc((100%-3rem)/4)]"
              >
                <Icon className="h-10 w-10 text-accent" />
                <h3 className="mt-6 font-display text-xl font-semibold">{a.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600">{a.description}</p>
                <p className="mt-6 border-t border-line pt-4 text-xs font-semibold uppercase tracking-wider text-accent">
                  ⌀ {a.diameters}
                </p>
              </Reveal>
            );
          })}
        </div>

        <Link href="/applications" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-accent">
          Бүх хэрэглээ үзэх
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function ArrowButton({ onClick, label, flip = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-white/30 transition-colors hover:border-accent hover:bg-accent"
    >
      <ArrowRightIcon className={`h-4 w-4 ${flip ? "rotate-180" : ""}`} />
    </button>
  );
}
