import portafolio from '../../assets/portafolio.png'
import { profile } from "../../data/content"

function NavLink({ href, label }) {
  return (
    <a
      href={href}
      className="block rounded-lg px-3 py-2 text-sm text-white/85 hover:text-white hover:bg-white/10 transition"
    >
      {label}
    </a>
  )
}

export default function LeftPanel() {
  return (
    <div className="h-full bg-[#0B1C2D] text-white px-10 py-12">
      <div className="flex items-center gap-4">
        <img
          src={portafolio}
          alt={profile.name}
          className="h-16 w-16 rounded-full object-cover ring-2 ring-white/20"
        />
        <div>
          <p className="font-semibold leading-tight">{profile.name}</p>
          <p className="text-xs text-white/70 mt-1">CEO & Senior International Executive</p>
        </div>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-white/75">
        {profile.title}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-white/85">
        {profile.tagline}
      </p>

      <div className="mt-8 border-t border-white/15 pt-6">
        <p className="text-xs uppercase tracking-widest text-white/60 mb-3">Secciones</p>
        <nav className="space-y-1">
          <NavLink href="#perspectiva" label="Mi Perspectiva" />
          <NavLink href="#institucional" label="Apoyo Institucional" />
          <NavLink href="#proyectos" label="Proyectos" />
          <NavLink href="#pco" label="People Connection Office" />
          <NavLink href="#valor" label="Generación de Valor" />
          <NavLink href="#experiencia" label="Experiencia y Credibilidad" />
          <NavLink href="#sobremi" label="Sobre mí" />
          <NavLink href="#diagnostico" label="Diagnóstico" />
          <NavLink href="#contacto" label="Contacto" />
        </nav>
      </div>

      <div className="mt-8 border-t border-white/15 pt-6 space-y-2">
        <p className="text-xs uppercase tracking-widest text-white/60 mb-2">Contacto</p>

        <a className="block text-sm text-white/85 hover:text-white" href={`mailto:${profile.email}`}>
          📧 {profile.email}
        </a>

        <a className="block text-sm text-white/85 hover:text-white" href={`https://wa.me/52${profile.phone.replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer">
          📱 WhatsApp {profile.phone}
        </a>

        <a className="block text-sm text-white/85 hover:text-white" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>

        <a className="block text-sm text-white/85 hover:text-white" href={profile.instagram} target="_blank" rel="noreferrer">
          Instagram ↗
        </a>

        <a
          href="#contacto"
          className="inline-flex mt-4 items-center justify-center rounded-lg bg-white text-primary px-4 py-2 text-sm font-semibold hover:bg-white/90 transition"
        >
          Contactarme
        </a>
      </div>
    </div>
  )
}