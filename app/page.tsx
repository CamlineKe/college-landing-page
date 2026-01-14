import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import ProgramsSection from "@/components/programs-section"
import CampusLifeSection from "@/components/campus-life-section"
import AdmissionProcessSection from "@/components/admission-process-section"
import StatisticsSection from "@/components/statistics-section"
import TestimonialsSection from "@/components/testimonials-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <CampusLifeSection />
      <AdmissionProcessSection />
      <StatisticsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
