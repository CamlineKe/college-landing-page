"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function CampusLifeSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  const facilities = [
    {
      image: "/modern-university-library-with-students-studying--.jpg",
      title: "State-of-the-Art Library",
      description:
        "24/7 access to over 2 million books, digital resources, and collaborative study spaces designed for modern learning.",
    },
    {
      image: "/advanced-science-laboratory-with-modern-equipment-.jpg",
      title: "Research Laboratories",
      description:
        "Cutting-edge facilities equipped with the latest technology for groundbreaking research across all disciplines.",
    },
    {
      image: "/university-sports-complex-with-swimming-pool--gym-.jpg",
      title: "Fitness & Recreation Center",
      description:
        "Complete wellness facilities including pools, courts, fitness equipment, and group exercise classes.",
    },
    {
      image: "/modern-university-dormitory-rooms--comfortable-liv.jpg",
      title: "Student Housing",
      description:
        "Comfortable, modern residence halls fostering community and providing a supportive living environment.",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % facilities.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [facilities.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % facilities.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + facilities.length) % facilities.length)
  }

  return (
    <section id="campus-life" ref={sectionRef} className="section-padding bg-muted">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 text-balance transition-all duration-800 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Campus Life & Facilities
          </h2>
          <p
            className={`text-xl text-muted-foreground max-w-3xl mx-auto text-pretty transition-all duration-800 delay-200 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Experience a vibrant campus community with world-class facilities designed to support your academic journey
            and personal growth.
          </p>
        </div>

        {/* Carousel */}
        <div
          className={`relative max-w-4xl mx-auto transition-all duration-800 delay-400 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <Card className="overflow-hidden">
            <div className="relative h-96 md:h-[500px]">
              <img
                src={facilities[currentSlide].image || "/placeholder.svg"}
                alt={facilities[currentSlide].title}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">{facilities[currentSlide].title}</h3>
                <p className="text-lg text-pretty">{facilities[currentSlide].description}</p>
              </div>
            </div>
          </Card>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white"
            onClick={nextSlide}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {facilities.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentSlide ? "bg-secondary" : "bg-border"
                }`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
