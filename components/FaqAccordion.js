"use client";
// Аль асуулт нээлттэй байгааг state-д хадгалах тул client компонент.

import { useState } from "react";
import { ChevronDownIcon } from "./Icons";

export default function FaqAccordion({ items }) {
  // Нээлттэй асуултын индекс. null = бүгд хаалттай. Анхдагчаар эхний асуулт нээлттэй.
  const [openIndex, setOpenIndex] = useState(0);

  // Дарсан асуулт нээлттэй бол хаана, хаалттай бол нээнэ (нэг удаад нэг л нээлттэй)
  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        // id-ууд — товч ба хариултыг хооронд нь холбож, дэлгэц уншигчид (accessibility) ойлгомжтой болгоно
        const buttonId = `faq-q-${i}`;
        const panelId = `faq-a-${i}`;
        // Placeholder хариултыг өөр өнгөөр ялгаж харуулна
        const isPlaceholder = item.answer.startsWith("[ХАРИУЛТ ОРУУЛАХ");

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
              >
                <span className="flex items-center gap-3 text-base font-semibold text-zinc-900 sm:text-lg">
                  {item.important && (
                    <span className="rounded bg-accent px-2 py-0.5 text-xs font-bold text-white">ЧУХАЛ</span>
                  )}
                  {item.question}
                </span>
                <ChevronDownIcon
                  className={`h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-accent" : ""
                  }`}
                />
              </button>
            </h3>

            {/* grid-rows 0fr → 1fr арга: өндөр нь тодорхойгүй контентыг зөөлөн нээх/хаах анимэйшн */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={
                    isPlaceholder
                      ? "mx-5 mb-5 rounded-md border border-dashed border-zinc-300 bg-zinc-50 px-4 py-3 text-sm leading-relaxed text-zinc-500 sm:mx-6"
                      : "px-5 pb-5 leading-relaxed text-zinc-600 sm:px-6"
                  }
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
