import { Nav } from "@/components/nav"
import { HeroSection as Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { ProjectsSection as Projects } from "@/components/projects"
import { Services } from "@/components/services"
import { Process } from "@/components/process"
import { Contact } from "@/components/contact"

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Services />
      <Process />
      <Contact />
    </main>
  )
}
