import SectionCard from "./SectionCard"
import { projects } from "../../data/content"

function ProjectCard({ p }) {
  return (
    <div className="rounded-2xl border border-gray-200 overflow-hidden bg-white">
      <div className="h-40 bg-gray-100">
        <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
      </div>
      <div className="p-6">
        <p className="text-xs uppercase tracking-widest text-gray-500">{p.subtitle}</p>
        <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
        <p className="mt-3 text-sm text-gray-700 leading-relaxed">{p.description}</p>
        <a
          href={p.href}
          className="inline-flex mt-5 items-center text-sm font-semibold text-primary hover:text-accent"
        >
          {p.linkLabel} →
        </a>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <SectionCard
      id="proyectos"
      title="Proyectos"
      subtitle="Tarjetas editables como en la referencia visual (puedes reemplazar por casos reales, servicios, o colaboraciones)."
    >
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={i} p={p} />
        ))}
      </div>
    </SectionCard>
  )
}