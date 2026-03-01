import SectionCard from "./SectionCard"
import { experience } from "../../data/content"

export default function Experience() {
  return (
    <SectionCard id="experiencia" title="Experiencia y Credibilidad">
      <ul className="space-y-2 text-sm text-gray-700 list-disc pl-5">
        {experience.points.map((x, i) => <li key={i}>{x}</li>)}
      </ul>
      <p className="mt-6 text-[15px] leading-relaxed text-gray-700">{experience.close}</p>
    </SectionCard>
  )
}