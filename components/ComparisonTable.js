import Link from "next/link";
import comparison from "@/data/comparison.json";
import SectionHeading from "./SectionHeading";
import { CheckIcon } from "./Icons";

// Ган арматуртай харьцуулсан хүснэгт.
// showLink=true үед доор нь "Дэлгэрэнгүй" холбоос гарна (нүүр хуудсанд).
export default function ComparisonTable({ showHeading = true, showLink = false }) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <SectionHeading
            eyebrow="Харьцуулалт"
            title="Полимер ба ган арматур"
            description="Гол үзүүлэлтүүдээр харьцуулбал."
          />
        )}

        {/* overflow-x-auto — жижиг дэлгэцэнд хүснэгт хажуу тийш гүйлгэгдэнэ */}
        <div className="mt-10 overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full min-w-[560px] text-left text-sm sm:text-base">
            <thead>
              <tr className="bg-cream text-xs uppercase tracking-wider">
                <th scope="col" className="px-4 py-4 font-semibold text-zinc-500 sm:px-6">Үзүүлэлт</th>
                <th scope="col" className="px-4 py-4 font-semibold text-accent sm:px-6">Полимер арматур</th>
                <th scope="col" className="px-4 py-4 font-semibold text-zinc-500 sm:px-6">Ган арматур</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {comparison.map((row) => (
                <tr key={row.property} className="align-top">
                  <th scope="row" className="px-4 py-4 font-semibold text-navy sm:px-6">
                    {row.property}
                  </th>
                  <Cell value={row.polymer} highlight={row.winner === "polymer"} />
                  <Cell value={row.steel} highlight={row.winner === "steel"} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-zinc-500">
          * Полимер арматурыг нугалж, гагнаж болохгүй. Булан, огтлолцол дээр шулуун арматурыг давхардуулан тавьж
          утас эсвэл хуванцар хавчаараар холбоно.
        </p>

        {showLink && (
          <Link href="/comparison" className="mt-6 inline-block font-semibold text-accent hover:underline">
            Дэлгэрэнгүй харьцуулалт →
          </Link>
        )}
      </div>
    </section>
  );
}

// Нэг нүд — давуу талтай бол ногоон тэмдэг тавина
function Cell({ value, highlight }) {
  return (
    <td className={`px-4 py-4 sm:px-6 ${highlight ? "font-medium text-navy" : "text-zinc-500"}`}>
      <span className="flex items-start gap-2">
        {highlight && <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />}
        {value}
      </span>
    </td>
  );
}
