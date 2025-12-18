import Hero from '../components/Hero'
import Skills from '../components/Skills'
import Academic from '../components/Academic'
import Portfolio from '../components/Portfolio'
import Contact from '../components/Contact'

export default function Home(){
  return (
    <>
      <Hero />
      <div className="mt-12 space-y-24">
        <Academic />
        <Skills />
        <Portfolio />
        <Contact />
      </div>
    </>
  )
}
