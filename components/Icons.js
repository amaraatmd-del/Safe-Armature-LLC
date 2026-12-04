// Сайтад ашиглах энгийн SVG icon-ууд.
// Гадны сан суулгалгүй өөрсдөө зурсан тул хурдан ачаална.
// АНХААР: Арматурын icon-ыг ЗӨВХӨН ШУЛУУН байдлаар зурна (полимер арматурыг нугалдаггүй).

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

// Шулуун арматурын саваа (хөндлөн ховилтой)
export function RebarIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="2" y="10" width="20" height="4" rx="1" />
      <path d="M6 10v4M10 10v4M14 10v4M18 10v4" />
    </svg>
  );
}

// Олон шулуун саваа зэрэгцсэн (нийлүүлэлт, бүтээгдэхүүн)
export function RebarBundleIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M2 6h20M2 12h20M2 18h20" />
      <path d="M6 5v2M12 5v2M18 5v2M6 11v2M12 11v2M18 11v2M6 17v2M12 17v2M18 17v2" />
    </svg>
  );
}

export function StrengthIcon({ className = "h-6 w-6" }) {
  // Суналтыг илэрхийлсэн: хоёр тийш татсан сум + шулуун саваа
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M6 12h12" strokeWidth="3" />
      <path d="M2 12h2M20 12h2M4 9l-2 3 2 3M20 9l2 3-2 3" />
    </svg>
  );
}

export function ShieldIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function FeatherIcon({ className = "h-6 w-6" }) {
  // Хөнгөн жин — жинлүүр
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M6 8h12l2 12H4L6 8z" />
      <path d="M9 8a3 3 0 016 0" />
    </svg>
  );
}

export function RulerIcon({ className = "h-6 w-6" }) {
  // Диаметр — штангенциркул маягийн хэмжилт
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h16M7 9l-3 3 3 3M17 9l3 3-3 3" />
    </svg>
  );
}

export function BoltOffIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M13 2L5 14h6l-1 8 8-12h-6l1-8z" />
      <path d="M3 3l18 18" />
    </svg>
  );
}

export function PhoneIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
    </svg>
  );
}

export function MessengerIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78c.02.57.6.94 1.12.71l1.98-.87c.17-.08.36-.09.54-.04.91.25 1.88.38 2.9.38 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2zm6 7.46l-2.94 4.66c-.47.74-1.47.93-2.17.4l-2.34-1.75a.6.6 0 00-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63L8.92 9.88c.47-.74 1.47-.93 2.17-.4l2.34 1.75a.6.6 0 00.72 0l3.16-2.4c.42-.32.97.18.69.63z" />
    </svg>
  );
}

export function MapPinIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

export function MailIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function ClockIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function CheckIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth="2.5">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

export function XIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth="2.5">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function MenuIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth="2">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth="2">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ImageIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="M21 16l-5-5-9 9" />
    </svg>
  );
}

export function CalculatorIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" strokeWidth="2.5" />
    </svg>
  );
}

// ---- Хэрэглээний чиглэлийн icon-ууд (нүүр хуудасны "Хэрэглээ" хэсэг) ----
export function HomeIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-5h4v5" />
      <path d="M2 22h20" />
    </svg>
  );
}

export function RoadIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M8 3L4 21M16 3l4 18" />
      <path d="M12 4v3M12 10v3M12 16v4" />
    </svg>
  );
}

export function FenceIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M5 21V6l2-2 2 2v15M15 21V6l2-2 2 2v15" />
      <path d="M2 10h20M2 16h20" />
    </svg>
  );
}

export function LeafIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z" />
      <path d="M5 19l8-8" />
    </svg>
  );
}

export function GridIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18" />
    </svg>
  );
}

export function DropIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M12 3s7 7.5 7 12a7 7 0 01-14 0c0-4.5 7-12 7-12z" />
    </svg>
  );
}
