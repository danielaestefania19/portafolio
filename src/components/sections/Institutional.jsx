import SectionCard from "./SectionCard"
import { institutional } from "../../data/content"

export default function Institutional() {
  return (
    <SectionCard
      id="institucional"
      title="Apoyo Institucional"
      subtitle="Tres líneas de acompañamiento para construir credibilidad, valor sostenible y ejecución coherente."
    >
      <div className="space-y-8">
        {institutional.map((item, i) => (
          <div key={i} className="border-l-4 border-primary/15 pl-5">
            <h3 className="text-lg font-semibold text-ink">{item.heading}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-gray-700">{item.text}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  )
}