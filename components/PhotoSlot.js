import Image from "next/image";
import { ImageIcon } from "./Icons";

// Зураг байвал харуулна, байхгүй бол "Зураг удахгүй" гэсэн хоосон байрлал.
export default function PhotoSlot({ src, alt = "", sizes = "100vw", className = "aspect-[4/3]" }) {
  return (
    <div className={`relative overflow-hidden bg-cream ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 text-zinc-400">
          <ImageIcon className="h-10 w-10" />
          <span className="text-xs font-medium uppercase tracking-wider">Зураг удахгүй</span>
        </div>
      )}
    </div>
  );
}
