import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { DevelopmentProcess } from "@/components/development-process"
import { ServicesSection } from "@/components/services-section"
import { CurrentlyDeveloping } from "@/components/currently-developing"
import { ProjectsSection } from "@/components/projects-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <DevelopmentProcess />
        <ServicesSection />
        <CurrentlyDeveloping />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
