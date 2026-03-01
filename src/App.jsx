import Layout from "./components/layout/Layout"
import Perspective from "./components/sections/Perspective"
import Institutional from "./components/sections/Institutional"
import Projects from "./components/sections/Projects"
import PCO from "./components/sections/PCO"
import Value from "./components/sections/Value"
import Experience from "./components/sections/Experience"
import About from "./components/sections/About"
import Diagnostic from "./components/sections/Diagnostic"
import Contact from "./components/sections/Contact"
import Footer from "./components/sections/Footer"

function App() {
  return (
    <Layout>
      <Perspective />
      <Institutional />
      <Projects />
      <PCO />
      <Value />
      <Experience />
      <About />
      <Diagnostic />
      <Contact />
      <Footer />
    </Layout>
  )
}

export default App