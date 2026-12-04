import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

// Компанийн лого (тунгалаг дэвсгэртэй PNG):
//   public/logo.png       — хар хөх үсэгтэй, цайвар дэвсгэр дээр
//   public/logo-light.png — цагаан үсэгтэй, бараан дэвсгэр дээр
// Эх файл: public/logo.jpg
export default function Logo({ dark = false, className = "h-10" }) {
  return (
    <Link href="/" className="inline-flex items-center" aria-label={`${site.name} — нүүр хуудас`}>
      <Image
        src={dark ? "/logo-light.png" : "/logo.png"}
        alt={`${site.nameEn} лого`}
        width={877}
        height={332}
        priority
        className={`${className} w-auto`}
      />
    </Link>
  );
}
