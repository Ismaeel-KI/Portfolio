import { useTheme } from '@/hooks/useTheme'
import { SkipLink } from '@/components/ui/SkipLink'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Skills } from '@/components/Skills'
import { Projects } from '@/components/Projects'
import { Experience } from '@/components/Experience'
import { Education } from '@/components/Education'
import { Research } from '@/components/Research'
import { GithubActivity } from '@/components/GithubActivity'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <SkipLink />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Research />
        <GithubActivity />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
