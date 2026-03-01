import SectionCard from "./SectionCard"
import { profile } from "../../data/content"

function buildMailto({ name, company, email, message }) {
  const subject = `Contacto desde Portafolio — ${name || "Sin nombre"}`
  const body =
`Nombre: ${name || "-"}
Empresa/Cargo: ${company || "-"}
Email: ${email || "-"}

Mensaje:
${message || "-"}`
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export default function Contact() {
  function onSubmit(e) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const payload = {
      name: fd.get("name"),
      company: fd.get("company"),
      email: fd.get("email"),
      message: fd.get("message"),
    }
    window.location.href = buildMailto(payload)
  }

  return (
    <SectionCard
      id="contacto"
      title="¿En qué te puedo apoyar?"
      subtitle="Conversemos. Puedes escribir aquí y se abrirá tu correo con el mensaje listo."
    >
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="rounded-xl border border-gray-200 p-6 bg-white">
          <p className="text-sm text-gray-700 leading-relaxed">
            📧 {profile.email}
          </p>
          <p className="mt-2 text-sm text-gray-700 leading-relaxed">
            📱 WhatsApp {profile.phone}
          </p>

          <div className="mt-6 space-y-2 text-sm">
            <a className="block text-primary hover:text-accent font-semibold" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="block text-primary hover:text-accent font-semibold" href={profile.instagram} target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
          </div>

          <div className="mt-8 rounded-lg overflow-hidden border border-gray-200">
            {/* Puedes reemplazar por el embed real */}
            <iframe
              title="Mapa"
              className="w-full h-56"
              loading="lazy"
              src="https://www.google.com/maps/embed?pb="
            />
          </div>

          <p className="mt-2 text-xs text-muted">
            (Opcional) Pega aquí tu embed real de Google Maps.
          </p>
        </div>

        <form onSubmit={onSubmit} className="rounded-xl border border-gray-200 p-6 bg-white">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-600">Nombre</label>
              <input name="name" className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600">Empresa / Cargo</label>
              <input name="company" className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="mt-4">
            <label className="text-xs font-semibold text-gray-600">Email</label>
            <input name="email" type="email" className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
          </div>

          <div className="mt-4">
            <label className="text-xs font-semibold text-gray-600">Mensaje</label>
            <textarea name="message" rows="5" className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
          </div>

          <button
            type="submit"
            className="mt-5 w-full rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-accent transition"
          >
            Enviar
          </button>

          <p className="mt-3 text-xs text-muted leading-relaxed">
            Nota: sin servidor, el “envío” abre tu app de correo con el mensaje prellenado.
          </p>
        </form>
      </div>
    </SectionCard>
  )
}