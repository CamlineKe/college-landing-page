"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Search, MessageCircle, GraduationCap } from "lucide-react"

export default function AdmissionProcessSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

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

  const steps = [
    {
      icon: FileText,
      title: "Apply",
      description: "Submit your online application with required documents and transcripts.",
      details: "Complete application form, personal statement, and letters of recommendation",
    },
    {
      icon: Search,
      title: "Review",
      description: "Our admissions team carefully evaluates your academic achievements and potential.",
      details: "Holistic review process considering academics, extracurriculars, and personal qualities",
    },
    {
      icon: MessageCircle,
      title: "Interview",
      description: "Participate in a personal interview to showcase your passion and goals.",
      details: "Virtual or in-person interviews with faculty and admissions counselors",
    },
    {
      icon: GraduationCap,
      title: "Enrollment",
      description: "Accept your offer and begin your journey toward academic excellence.",
      details: "Orientation, course registration, and welcome to the Excellence University family",
    },
  ]

  return (
    <section id="admissions" ref={sectionRef} className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 text-balance transition-all duration-800 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Admission Process
          </h2>
          <p
            className={`text-xl text-muted-foreground max-w-3xl mx-auto text-pretty transition-all duration-800 delay-200 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Your journey to Excellence University begins here. Follow our streamlined admission process designed to
            identify and welcome exceptional students.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card
              key={step.title}
              className={`relative hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-6 text-center">
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>

                {/* Icon */}
                <step.icon className="h-12 w-12 text-secondary mx-auto mb-4 mt-4" />

                {/* Title */}
                <h3 className="text-xl font-semibold text-card-foreground mb-3">{step.title}</h3>

                {/* Description */}
                <p className="text-muted-foreground mb-4 text-pretty">{step.description}</p>

                {/* Details */}
                <p className="text-sm text-muted-foreground text-pretty">{step.details}</p>
              </CardContent>

              {/* Connector Line (except for last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border transform -translate-y-1/2"></div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
