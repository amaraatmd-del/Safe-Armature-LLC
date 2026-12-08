import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

// Хуудасны төгсгөлийн уриалга — бөөрөнхий булантай бараан карт, арын шулуун торон хээтэй
export default function CtaBanner() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-ink px-6 py-14 text-white sm:px-14 sm:py-20">
          {/* Шулуун арматурын тор шиг хээ — баруун тал руу тодорно */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-2/3 opacity-40 [mask-image:linear-gradient(to_left,black,transparent)]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #d9c39a 2px, transparent 2px), linear-gradient(to bottom, #d9c39a 2px, transparent 2px)",
              backgroundSize: "44px 44px",
            }}
          />
          <div className="relative max-w-xl">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Төсөлдөө хэдэн метр арматур хэрэгтэй вэ?</h2>
            <p className="mt-4 text-white/75">
              Тооцоолуураар диаметр, метрээ гаргаад үнийн санал аваарай. Бид тантай холбогдоно.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold transition-colors hover:bg-accent-dark"
              >
                Үнийн санал авах
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/calculator"
                className="inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-cream"
              >
                Тооцоолуур
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
