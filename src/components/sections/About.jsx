import SectionCard from "./SectionCard"
import { about } from "../../data/content"

export default function About() {
  return (
    <SectionCard id="sobremi" title="Sobre mí" subtitle="(Aquí puedes añadir una semblanza más extensa si deseas)">
      <div className="space-y-4 text-[15px] leading-relaxed text-gray-700">
        {about.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </SectionCard>
  )
}