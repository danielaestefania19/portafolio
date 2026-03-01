import LeftPanel from "./LeftPanel"

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-bg">
      <div className="mx-auto flex max-w-350">
        <aside className="hidden lg:block lg:w-105">
          <div className="sticky top-0 h-screen">
            <LeftPanel />
          </div>
        </aside>
        <main className="w-full lg:w-[calc(100%-420px)] px-6 sm:px-10 lg:px-14 py-10">
          {children}
        </main>
      </div>
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-primary text-white border-t border-white/10">
        <div className="flex justify-around py-3 text-xs">
          <a href="#perspectiva" className="opacity-90 hover:opacity-100">Perspectiva</a>
          <a href="#institucional" className="opacity-90 hover:opacity-100">Institucional</a>
          <a href="#pco" className="opacity-90 hover:opacity-100">PCO</a>
          <a href="#contacto" className="opacity-90 hover:opacity-100">Contacto</a>
        </div>
      </div>
    </div>
  )
}