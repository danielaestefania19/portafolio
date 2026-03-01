import SectionCard from "./SectionCard"
import { perspective } from "../../data/content"

export default function Perspective() {
  return (
    <SectionCard id="perspectiva" title="Mi Perspectiva">
      <div className="space-y-4 text-[15px] leading-relaxed text-gray-700">
        {perspective.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </SectionCard>
  )
}