export default function SectionCard({ id, title, subtitle, children }) {
  return (
    <section id={id} className="mb-10">
      <div className="bg-surface rounded-2xl shadow-card p-8 sm:p-10">
        <div className="mb-6">
          <h2 className="text-3xl sm:text-4xl">{title}</h2>
          {subtitle ? (
            <p className="mt-2 text-sm text-muted leading-relaxed">{subtitle}</p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  )
}