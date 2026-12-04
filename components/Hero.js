"use client";
// Нүүр хуудасны Hero: бүтэн дэлгэцийн видео scroll-оор урагшилна (scroll-scrub).
// Видеоны агуулга: манай шулуун полимер арматураар суурь тавигдаж → бетон цутгагдаж → дээр нь байшин бий болно.
//
// ВИДЕО ФАЙЛ: public/video/hero.mp4 (16:9, дуугүй, 8–10 сек).
// Файл байхгүй/ачаалагдаагүй үед poster зураг (public/video/foundation-poster.jpg) харагдана.
// АНХААР: видеонд арматур ЗААВАЛ ШУЛУУН байх ёстой — нугалсан, хомуттай кадр байвал ашиглахгүй.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowRightIcon } from "./Icons";

const VIDEO_SRC = "/video/hero.mp4";
const POSTER_SRC = "/video/foundation-poster.jpg";

// Видеоны үе шатууд (progress-ийн хүрээ)
const STAGES = [
  { until: 0.34, label: "Полимер арматур" },
  { until: 0.67, label: "Бетон суурь" },
  { until: 1, label: "Таны байшин" },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    // Хөдөлгөөн багасгах тохиргоотой хэрэглэгчид видеог гүйлгэхгүй, зөвхөн зураг харуулна
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));
      setProgress(p);

      // Видеог тухайн цэг рүү шилжүүлнэ (тоглуулахгүй, зөвхөн байрлалыг нь солино)
      const v = videoRef.current;
      if (v && v.duration) {
        const t = p * (v.duration - 0.05);
        if (Math.abs(v.currentTime - t) > 0.01) v.currentTime = t;
      }
    };
    // requestAnimationFrame — дэлгэц шинэчлэгдэх бүрт нэг л удаа тооцоолно (гүйцэтгэл сайн)
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const activeStage = STAGES.findIndex((s) => progress <= s.until);
  // Текст эхний 40%-д бүрэн харагдаж, дараа нь аажмаар бүдгэрнэ — видео өөрөө ярина
  const textOpacity = reduced ? 1 : Math.max(0.15, 1 - Math.max(0, progress - 0.4) * 2);

  return (
    <section ref={sectionRef} className={`relative bg-ink ${reduced ? "" : "h-[260vh]"}`}>
      {/* sticky: section-ийг гүйлгэж дуустал энэ хайрцаг дэлгэцэнд наалдана (top-16 = Header-ийн өндөр) */}
      <div className="sticky top-16 h-[calc(100svh-4rem)] max-h-[1000px] min-h-[560px] overflow-hidden text-white">
        {/* ---- Дэвсгэр: poster + видео ---- */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={POSTER_SRC}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            videoReady ? "opacity-0" : "opacity-100"
          }`}
        />
        {!reduced && (
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            onLoadedData={() => setVideoReady(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        {/* Текст уншигдахаар зүүн тал болон доод талыг бараан болгоно */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

        {/* ---- Текст ---- */}
        <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-24" style={{ opacity: textOpacity }}>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Полимер арматур үйлдвэрлэгч · {site.foundedYear} оноос
            </p>

            <h1 className="mt-6 font-display text-4xl leading-[1.1] sm:text-6xl lg:text-7xl">
              Бат бөх барилга
              <br />
              <span className="text-accent">бат бөх сууриас</span>
              <br />
              эхэлдэг.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-300 sm:text-lg">
              Бид шилэн мяндас полимер арматур үйлдвэрлэдэг. Ган арматураас 2.5–3 дахин бат бөх, зэврэхгүй, хөнгөн —
              таны байшингийн суурь олон жил найдвартай.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-accent-dark"
              >
                Үнийн санал авах
                <ArrowRightIcon />
              </Link>
              <Link
                href="/calculator"
                className="inline-flex items-center justify-center rounded-md border border-white/30 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-accent hover:text-accent"
              >
                Тооцоолуур
              </Link>
            </div>
          </div>
        </div>

        {/* ---- Үе шатын заагч (видео хаана явж байгааг харуулна) ---- */}
        {!reduced && (
          <div className="absolute inset-x-0 bottom-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ol className="flex max-w-xl gap-4 text-[11px] font-semibold uppercase tracking-widest sm:text-xs">
              {STAGES.map((s, i) => (
                <li key={s.label} className="flex-1">
                  <div className="h-px w-full bg-white/20">
                    <div
                      className="h-px bg-accent"
                      style={{
                        width: `${Math.min(1, Math.max(0, (progress - (STAGES[i - 1]?.until ?? 0)) / (s.until - (STAGES[i - 1]?.until ?? 0)))) * 100}%`,
                      }}
                    />
                  </div>
                  <p className={`mt-2 ${i === activeStage ? "text-white" : "text-zinc-500"}`}>
                    0{i + 1} · {s.label}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
