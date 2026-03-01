import SectionCard from "./SectionCard"
import { valueGeneration } from "../../data/content"

export default function Value() {
  return (
    <SectionCard id="valor" title="Generación de Valor">
      <p className="text-[15px] text-gray-700 leading-relaxed">{valueGeneration.lead}</p>

      <ul className="mt-6 space-y-2 text-sm text-gray-700 list-disc pl-5">
        {valueGeneration.points.map((x, i) => <li key={i}>{x}</li>)}
      </ul>

      <p className="mt-6 text-[15px] text-gray-700 leading-relaxed">{valueGeneration.close}</p>
    </SectionCard>
  )
}