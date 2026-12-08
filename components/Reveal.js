"use client";
// Гүйлгэж хүрэх үед агуулгыг хажуу/доороос гаргаж ирнэ.
// from: "left" | "right" | "up"; delay: мс (хэд хэдэн зүйлийг ээлжлэн гаргахад).
// Нэг удаа гарч ирээд дахин нуугдахгүй.

import { useEffect, useRef } from "react";

export default function Reveal({ as: Tag = "div", from = "up", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${from} ${className}`}
      style={delay ? { "--reveal-delay": `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
