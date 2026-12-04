"use client";
// Scroll хийхэд суурь шат шатаар бүтээгдэх анимэйшн.
// Ажиллах зарчим:
//   1) Гадна <section> нь маш өндөр (400vh) — хэрэглэгч түүнийг гүйлгэж өнгөрөх хугацаа = анимэйшны урт.
//   2) Дотор нь "sticky" хайрцаг дэлгэцэнд наалдаж үлдэнэ.
//   3) Section хэр их гүйлгэгдсэнийг 0→1 хүртэлх "progress" тоо болгож, SVG-ийн хэсэг бүрийг түүгээр удирдана.
// АНХААР: Арматурыг ЗӨВХӨН ШУЛУУН зурна. Булан/залгаас дээр давхардуулан (overlap) тавьж уяна.

import { useEffect, useRef, useState } from "react";

// Үе шатууд: [эхлэх, дуусах] progress-ийн хүрээ
const STAGES = [
  { range: [0, 0.2], title: "Шуудуу ухах", text: "Суурийн шуудууг зураг төслийн дагуу ухна." },
  {
    range: [0.2, 0.55],
    title: "Полимер арматур тавих",
    text: "Шулуун арматурыг давхардуулан тавьж, утас эсвэл хавчаараар уяна. Нугалахгүй.",
  },
  { range: [0.55, 0.75], title: "Бетон цутгах", text: "Зэврэхгүй арматур бетон дотор удаан эдэлгээтэй ажиллана." },
  { range: [0.75, 1], title: "Барилга босгох", text: "Бат бөх суурин дээр барилгаа босгоно." },
];

// Туслах функц: progress-ийг [start, end] хүрээнд 0→1 болгоно (хүрээнээс гадуур 0 эсвэл 1)
const seg = (p, start, end) => Math.min(1, Math.max(0, (p - start) / (end - start)));

// Суурийн хэмжээс (SVG координат)
const GROUND_Y = 300; // газрын түвшин
const TRENCH = { x1: 80, x2: 720, bottom: 420 };
const TOP_BAR_Y = 330;
const BOTTOM_BAR_Y = 400;

// Хэвтээ арматурууд. Нэг мөр нь 2 саваанаас бүрдэх ба дунд нь ДАВХАРДАНА (lap splice) —
// урт арматурыг нугалж залгадаггүй, ингэж давхардуулж уядаг.
const H_BARS = [
  { x1: 95, x2: 440, y: BOTTOM_BAR_Y },
  { x1: 360, x2: 705, y: BOTTOM_BAR_Y - 5 },
  { x1: 95, x2: 440, y: TOP_BAR_Y },
  { x1: 360, x2: 705, y: TOP_BAR_Y + 5 },
];
// Босоо шулуун саваанууд (хоёр мөрийг холбох)
const V_BARS = Array.from({ length: 9 }, (_, i) => 110 + i * 72.5);

export default function BuildAnimation() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    // Хөдөлгөөн багасгах тохиргоотой хэрэглэгчид (accessibility) эцсийн дүрсийг шууд харуулна
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setProgress(1);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight; // гүйлгэх боломжтой зай
      setProgress(Math.min(1, Math.max(0, -rect.top / scrollable)));
    };
    // requestAnimationFrame — scroll бүрт биш, дэлгэц шинэчлэгдэх бүрт нэг л удаа тооцоолно (гүйцэтгэл сайн)
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      // Компонент устахад listener-уудыг цэвэрлэнэ (санах ойн алдагдлаас сэргийлнэ)
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // ---- Үе шат бүрийн дотоод progress ----
  const dig = seg(progress, 0.02, 0.2);
  const barsP = seg(progress, 0.22, 0.48);
  const tiesP = seg(progress, 0.48, 0.55);
  const concreteP = seg(progress, 0.57, 0.75);
  const wallsP = seg(progress, 0.77, 0.92);
  const roofP = seg(progress, 0.9, 1);
  const activeStage = STAGES.findIndex((s) => progress <= s.range[1]);

  const allBars = [...H_BARS.map((b) => ({ ...b, type: "h" })), ...V_BARS.map((x) => ({ x, type: "v" }))];
  const trenchDepth = (TRENCH.bottom - GROUND_Y) * dig;
  const concreteTop = TRENCH.bottom - (TRENCH.bottom - (GROUND_Y - 20)) * concreteP; // газраас 20-оор дээш гарна
  const wallTop = 280 - 150 * wallsP;

  return (
    <section ref={sectionRef} className={`relative bg-zinc-900 ${reduced ? "" : "h-[400vh]"}`}>
      {/* sticky: section-ийг гүйлгэж дуустал энэ хайрцаг дэлгэцэнд наалдана (top-16 = Header-ийн өндөр) */}
      <div className="sticky top-16 flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-grid text-white">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-5 lg:px-8">
          {/* ---- Текст, үе шатууд ---- */}
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Хэрхэн ашигладаг вэ?</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Суурь алхам алхмаар</h2>

            <ol className="mt-6 space-y-2 sm:space-y-4">
              {STAGES.map((s, i) => {
                const done = i < activeStage || progress >= 1;
                const active = i === activeStage && progress < 1;
                return (
                  <li
                    key={s.title}
                    className={`flex gap-4 rounded-lg p-2 transition-opacity duration-300 sm:p-3 ${
                      active ? "bg-white/5 opacity-100" : done ? "opacity-70" : "opacity-35"
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold ${
                        active || done ? "bg-accent text-white" : "border border-zinc-600 text-zinc-400"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      {/* Утсан дээр зөвхөн идэвхтэй алхмын тайлбарыг харуулж, зай хэмнэнэ */}
                      <p className={`text-sm text-zinc-400 ${active ? "block" : "hidden sm:block"}`}>{s.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Явцын зураас */}
            <div className="mt-6 h-1 w-full overflow-hidden rounded bg-zinc-800">
              <div className="h-full bg-accent" style={{ width: `${progress * 100}%` }} />
            </div>
          </div>

          {/* ---- SVG дүрслэл (хажуу талын зүсэлт) ---- */}
          <div className="lg:col-span-3">
            <svg viewBox="60 20 680 440" className="w-full" role="img" aria-label="Полимер арматураар суурь цутгах үе шатууд">
              <defs>
                {/* Хөрсний зураасан (hatch) хээ — инженерийн зургийн стиль */}
                <pattern id="soil" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="12" height="12" fill="#3f3f46" />
                  <line x1="0" y1="0" x2="0" y2="12" stroke="#52525b" strokeWidth="3" />
                </pattern>
              </defs>

              {/* Хөрс */}
              <rect x="0" y={GROUND_Y} width="800" height={460 - GROUND_Y} fill="url(#soil)" />
              <line x1="0" y1={GROUND_Y} x2="800" y2={GROUND_Y} stroke="#a1a1aa" strokeWidth="2" />

              {/* Шуудуу — доошоо ухагдана */}
              <rect
                x={TRENCH.x1}
                y={GROUND_Y}
                width={TRENCH.x2 - TRENCH.x1}
                height={trenchDepth}
                fill="#18181b"
                stroke="#71717a"
                strokeDasharray="6 4"
              />

              {/* Арматурууд — нэг нэгээр нь ШУЛУУН шугамаар "сунган" гаргана */}
              {allBars.map((b, i) => {
                // Саваа бүр өөрийн ээлжинд гарч ирнэ
                const t = seg(barsP, i / allBars.length, (i + 1.5) / allBars.length);
                if (t <= 0) return null;
                const line =
                  b.type === "h"
                    ? { x1: b.x1, y1: b.y, x2: b.x1 + (b.x2 - b.x1) * t, y2: b.y }
                    : { x1: b.x, y1: BOTTOM_BAR_Y + 8, x2: b.x, y2: BOTTOM_BAR_Y + 8 - (BOTTOM_BAR_Y - TOP_BAR_Y + 16) * t };
                return (
                  <g key={i}>
                    <line {...line} stroke="var(--color-accent)" strokeWidth={b.type === "h" ? 6 : 4} strokeLinecap="butt" />
                    {/* Ховил (rib) — шулуун саваан дээрх жижиг тасархай */}
                    <line {...line} stroke="#18181b" strokeWidth={b.type === "h" ? 6 : 4} strokeDasharray="2 9" opacity="0.45" />
                  </g>
                );
              })}

              {/* Уяа (tie) — хэвтээ, босоо саваа огтлолцох цэгүүдэд */}
              {tiesP > 0 &&
                V_BARS.flatMap((x) => [
                  [x, TOP_BAR_Y + 2],
                  [x, BOTTOM_BAR_Y - 2],
                ]).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 * tiesP} fill="#e4e4e7" opacity={tiesP} />)}

              {/* Давхардлын тайлбар — арматур тавьж дуусах үед харагдана */}
              <g opacity={seg(progress, 0.45, 0.52) * (1 - seg(progress, 0.6, 0.66))}>
                <rect x="360" y={TOP_BAR_Y - 12} width="80" height={BOTTOM_BAR_Y - TOP_BAR_Y + 24} fill="none" stroke="#fafafa" strokeDasharray="4 3" />
                <line x1="400" y1={TOP_BAR_Y - 12} x2="400" y2="250" stroke="#fafafa" />
                <text x="400" y="238" textAnchor="middle" fill="#fafafa" fontSize="15" fontWeight="600">
                  Давхардуулан уяна — нугалахгүй
                </text>
              </g>

              {/* Бетон — доороос дээш дүүрнэ, арматур бүдэг харагдсаар үлдэнэ */}
              {concreteP > 0 && (
                <rect
                  x={TRENCH.x1}
                  y={concreteTop}
                  width={TRENCH.x2 - TRENCH.x1}
                  height={TRENCH.bottom - concreteTop}
                  fill="#a1a1aa"
                  opacity="0.88"
                />
              )}

              {/* Хана — суурин дээрээс дээш босно */}
              {wallsP > 0 && (
                <g>
                  <rect x="130" y={wallTop} width="540" height={280 - wallTop} fill="#e4e4e7" />
                  {/* Цонх, хаалга — хана хангалттай өндөр болсны дараа */}
                  <g opacity={seg(wallsP, 0.7, 1)}>
                    <rect x="190" y="170" width="80" height="60" fill="#27272a" />
                    <rect x="530" y="170" width="80" height="60" fill="#27272a" />
                    <rect x="365" y="190" width="70" height="90" fill="#27272a" />
                  </g>
                </g>
              )}

              {/* Дээвэр — дээрээс буух мэт */}
              {roofP > 0 && (
                <polygon
                  points="110,130 400,40 690,130"
                  fill="var(--color-accent)"
                  opacity={roofP}
                  transform={`translate(0 ${-30 * (1 - roofP)})`}
                />
              )}

              {/* Шошго */}
              <text x="90" y="450" fill="#a1a1aa" fontSize="14" opacity={seg(progress, 0.25, 0.3) * (1 - concreteP)}>
                ⌀6 мм полимер арматур (= ⌀8 мм ган)
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
