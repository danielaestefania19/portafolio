import SectionCard from "./SectionCard"
import { diagnostic } from "../../data/content"

export default function Diagnostic() {
  return (
    <SectionCard
      id="diagnostico"
      title="Diagnóstico en Relaciones Institucionales"
      subtitle="Autodiagnóstico para identificar fortalezas y áreas de oportunidad y construir un plan de acción."
    >
      <p className="text-[15px] leading-relaxed text-gray-700">{diagnostic.intro}</p>

      <div className="mt-8 space-y-4">
        {diagnostic.sections.map((s, i) => (
          <details key={i} className="rounded-xl border border-gray-200 bg-white p-5">
            <summary className="cursor-pointer font-semibold text-ink">
              {s.title}
            </summary>
            <ul className="mt-4 space-y-2 text-sm text-gray-700 list-disc pl-5">
              {s.items.map((q, j) => <li key={j}>{q}</li>)}
            </ul>
          </details>
        ))}
      </div>

      <div className="mt-10 flex flex-col sm:flex-row gap-3">
        <a
          className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-accent transition"
          href="/diagnostico.pdf"
          download
        >
          Descargar diagnóstico (PDF)
        </a>
        <p className="text-xs text-muted leading-relaxed self-center">
          Coloca el archivo en <code className="bg-bg px-1 py-0.5 rounded">/public/diagnostico.pdf</code>.
        </p>
      </div>
    </SectionCard>
  )
}