import Navbar from "@/components/navbar"
import Hero from "@/components/sections/hero"
import Services from "@/components/sections/services"
import Skills from "@/components/sections/skills"
import Experience from "@/components/sections/experience"
import Projects from "@/components/sections/projects"
import ContactCTA from "@/components/sections/contact-cta"

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <Navbar />
      <div className="relative">
        {/* background grid */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid" />
        <Hero />
      </div>
      <Services />
      <Skills />
      <Experience />
      <Projects />
      <ContactCTA />
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-8 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Anurag Yadav. All rights reserved.
        </div>
      </footer>
    </main>
  )
}
