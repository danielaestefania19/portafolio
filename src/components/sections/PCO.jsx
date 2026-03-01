import SectionCard from "./SectionCard"
import { pco } from "../../data/content"

export default function PCO() {
  return (
    <SectionCard
      id="pco"
      title="People Connection Office (PCO)"
      subtitle="Un modelo de acompañamiento humano, cultural y relacional dentro de la organización."
    >
      <p className="text-[15px] leading-relaxed text-gray-700">{pco.intro}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-gray-700">{pco.statement}</p>

      <div className="mt-10 grid lg:grid-cols-2 gap-8">
        <div className="rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold">Propósito</h3>
          <ul className="mt-4 space-y-2 text-sm text-gray-700 list-disc pl-5">
            {pco.purpose.map((x, i) => <li key={i}>{x}</li>)}
          </ul>
        </div>

        <div className="rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold">Qué lo hace diferente</h3>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            {pco.different.map((x, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-primary font-bold">✔</span>
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold">Áreas de Enfoque</h3>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {pco.focusAreas.map((a, i) => (
            <div key={i} className="rounded-lg bg-bg p-4">
              <p className="font-semibold text-ink">{a.title}</p>
              <p className="mt-1 text-sm text-gray-700">{a.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid lg:grid-cols-2 gap-8">
        <div className="rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold">Impacto para la Organización</h3>
          <ul className="mt-4 space-y-2 text-sm text-gray-700 list-disc pl-5">
            {pco.impact.map((x, i) => <li key={i}>{x}</li>)}
          </ul>
        </div>

        <div className="rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold">Por qué este rol es único</h3>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">{pco.unique}</p>
        </div>
      </div>
    </SectionCard>
  )
}