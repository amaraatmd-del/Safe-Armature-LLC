"use client";
// Нүүр хуудасны Hero: бүтэн дэлгэцийн видео (автоматаар, дуугүй, давтагдаж) дээр
// зүүн талд ТОМ гарчиг, баруун талд товч тайлбар, доод голд "Алгасах" товч.
//
// ВИДЕО ФАЙЛ: public/video/hero.mp4
// Файл ачаалагдах хүртэл poster зураг (public/images/foundation.jpg) харагдана.
// АНХААР: видеонд арматур ЗААВАЛ ШУЛУУН байх ёстой — нугалсан, хомуттай кадр байвал ашиглахгүй.

import { useEffect, useState } from "react";
import { ChevronDownIcon } from "./Icons";

const VIDEO_SRC = "/video/hero.mp4";
const POSTER_SRC = "/images/foundation.jpg";

export default function Hero() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    // Хөдөлгөөн багасгах тохиргоотой хэрэглэгчид видео тоглуулахгүй, зөвхөн зураг харуулна
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <section className="relative h-svh min-h-[600px] overflow-hidden bg-ink text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={POSTER_SRC} alt="" className="hero-zoom absolute inset-0 h-full w-full object-cover" />
      {!reduced && (
        <video
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="hero-zoom absolute inset-0 h-full w-full object-cover"
        />
      )}
      {/* Текст уншигдахаар дээд талыг бараан болгоно */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/35 to-ink/50" />

      <div className="relative mx-auto grid max-w-7xl gap-6 px-4 pt-32 sm:px-6 sm:pt-40 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <h1 className="font-display text-4xl font-semibold uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          {/* Мөр бүр доороос ээлжлэн гарч ирнэ */}
          <span className="hero-line"><span style={{ animationDelay: "0.3s" }}>Бат бөх</span></span>
          <span className="hero-line"><span style={{ animationDelay: "0.45s" }}>суурийг</span></span>
          <span className="hero-line"><span className="text-accent" style={{ animationDelay: "0.6s" }}>бүтээнэ</span></span>
        </h1>
        <p className="hero-text max-w-md text-sm leading-relaxed text-white/85 sm:text-base lg:justify-self-end lg:pt-3 lg:text-right">
          Бид 2018 оноос хойш шилэн мяндас полимер арматур үйлдвэрлэж байна. Ган арматураас 2.5–3 дахин бат бөх,
          зэврэхгүй, хөнгөн арматураар таны барилгын суурь, зам, хашаа олон жил найдвартай.
        </p>
      </div>

      {/* Дараагийн хэсэг рүү гүйлгэх товч */}
      <a
        href="#intro"
        className="hero-skip absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-white shadow-lg transition-transform hover:translate-y-0.5">
          <ChevronDownIcon className="h-5 w-5" />
        </span>
        Алгасах
      </a>
    </section>
  );
}
