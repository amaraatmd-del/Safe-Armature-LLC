import Link from "next/link";

// Байхгүй хуудас руу ороход харагдах 404 хуудас
export const metadata = { title: "Хуудас олдсонгүй" };

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center bg-zinc-50 bg-grid-light px-4 py-20 text-center">
      <div>
        <p className="text-7xl font-extrabold text-accent">404</p>
        <h1 className="mt-4 text-2xl font-bold text-zinc-900">Хуудас олдсонгүй</h1>
        <p className="mt-2 text-zinc-600">Таны хайсан хуудас байхгүй эсвэл зөөгдсөн байна.</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-md bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-dark"
        >
          Нүүр хуудас руу буцах
        </Link>
      </div>
    </section>
  );
}
