"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

export default function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  const testimonials = [
    {
      name: "Sarah Johnson",
      course: "Computer Science, Class of 2023",
      image: "/professional-headshot-of-young-woman--smiling--bus.jpg",
      quote:
        "Excellence University provided me with not just technical skills, but the confidence to innovate. The supportive faculty and cutting-edge resources prepared me for a successful career in tech.",
    },
    {
      name: "Michael Chen",
      course: "Business Administration, Class of 2022",
      image: "/professional-headshot-of-young-man--confident-smil.jpg",
      quote:
        "The business program's emphasis on real-world applications and networking opportunities opened doors I never imagined. I'm now leading a startup that's making a real difference.",
    },
    {
      name: "Dr. Emily Rodriguez",
      course: "Biomedical Sciences, Class of 2020",
      image: "/professional-headshot-of-woman-in-lab-coat--confid.jpg",
      quote:
        "The research opportunities at Excellence University were unparalleled. Working alongside renowned faculty on groundbreaking projects shaped my career in medical research.",
    },
    {
      name: "James Thompson",
      course: "Engineering, Class of 2021",
      image: "/professional-headshot-of-young-man--engineering-ba.jpg",
      quote:
        "The hands-on approach to learning and state-of-the-art facilities gave me practical experience that employers value. I landed my dream job before graduation.",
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
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section ref={sectionRef} className="section-padding bg-muted">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 text-balance transition-all duration-800 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Student Success Stories
          </h2>
          <p
            className={`text-xl text-muted-foreground max-w-3xl mx-auto text-pretty transition-all duration-800 delay-200 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Hear from our graduates who are making their mark in the world and changing lives through their Excellence
            University education.
          </p>
        </div>

        <div
          className={`relative max-w-4xl mx-auto transition-all duration-800 delay-400 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <Card className="overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                <Quote className="h-12 w-12 text-secondary mx-auto mb-6" />
                <blockquote className="text-xl md:text-2xl text-card-foreground mb-8 text-pretty leading-relaxed">
                  "{testimonials[currentTestimonial].quote}"
                </blockquote>
                <div className="flex items-center justify-center space-x-4">
                  <img
                    src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                    alt={testimonials[currentTestimonial].name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <div className="font-semibold text-card-foreground text-lg">
                      {testimonials[currentTestimonial].name}
                    </div>
                    <div className="text-muted-foreground">{testimonials[currentTestimonial].course}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/90 hover:bg-background"
            onClick={prevTestimonial}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/90 hover:bg-background"
            onClick={nextTestimonial}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentTestimonial ? "bg-secondary" : "bg-border"
                }`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
