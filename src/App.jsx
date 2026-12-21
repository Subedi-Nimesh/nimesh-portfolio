
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Preloader from './components/layout/Preloader'
import CustomCursor from './components/common/CustomCursor'
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Expertise from './sections/Expertise/Expertise'

function App() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Expertise />
      </main>

      <Footer />
    </>
  )
}

export default App
