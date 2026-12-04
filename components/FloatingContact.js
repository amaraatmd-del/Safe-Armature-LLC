import Link from "next/link";
import { site } from "@/lib/site";
import { MessengerIcon, PhoneIcon } from "./Icons";

// Баруун доод буланд тогтмол (fixed) байх холбоо барих товчнууд.
// lib/site.js-д messengerUrl, phoneHref тохируулаагүй бол /contact хуудас руу очно
// (буруу/хоосон холбоос гаргахгүйн тулд).
export default function FloatingContact() {
  const messengerHref = site.messengerUrl || "/contact";
  const phoneHref = site.phoneHref || "/contact";
  const isExternal = Boolean(site.messengerUrl);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <Link
        href={messengerHref}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#0866FF] text-white shadow-lg transition-transform hover:scale-105"
        aria-label="Messenger-ээр бичих"
        title="Messenger-ээр бичих"
      >
        <MessengerIcon className="h-7 w-7" />
      </Link>
      <Link
        href={phoneHref}
        className="grid h-14 w-14 place-items-center rounded-full bg-accent text-white shadow-lg transition-transform hover:scale-105"
        aria-label={`Залгах: ${site.phone}`}
        title={`Залгах: ${site.phone}`}
      >
        <PhoneIcon className="h-6 w-6" />
      </Link>
    </div>
  );
}
