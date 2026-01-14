"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Microscope, Calculator, Palette, Briefcase, Code } from "lucide-react"

export default function ProgramsSection() {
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

  const programs = [
    {
      icon: Code,
      title: "Computer Science",
      description:
        "Master cutting-edge technologies and software development with hands-on projects and industry partnerships.",
      features: ["AI & Machine Learning", "Software Engineering", "Cybersecurity"],
    },
    {
      icon: Briefcase,
      title: "Business Administration",
      description:
        "Develop leadership skills and business acumen through real-world case studies and internship opportunities.",
      features: ["Entrepreneurship", "Finance", "Marketing"],
    },
    {
      icon: Microscope,
      title: "Biomedical Sciences",
      description:
        "Explore the frontiers of medical research and healthcare innovation in state-of-the-art laboratories.",
      features: ["Research Opportunities", "Clinical Experience", "Graduate School Prep"],
    },
    {
      icon: Palette,
      title: "Fine Arts",
      description:
        "Express your creativity through diverse artistic mediums with renowned faculty and exhibition opportunities.",
      features: ["Studio Practice", "Art History", "Digital Media"],
    },
    {
      icon: Calculator,
      title: "Engineering",
      description: "Solve complex challenges through innovative engineering solutions and collaborative project work.",
      features: ["Civil Engineering", "Mechanical Engineering", "Electrical Engineering"],
    },
    {
      icon: BookOpen,
      title: "Liberal Arts",
      description: "Develop critical thinking and communication skills through interdisciplinary studies and research.",
      features: ["Philosophy", "Literature", "History"],
    },
  ]

  return (
    <section id="programs" ref={sectionRef} className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 text-balance transition-all duration-800 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Academic Programs
          </h2>
          <p
            className={`text-xl text-muted-foreground max-w-3xl mx-auto text-pretty transition-all duration-800 delay-200 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Discover world-class programs designed to prepare you for success in your chosen field. Our comprehensive
            curriculum combines theoretical knowledge with practical experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Card
              key={program.title}
              className={`hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <program.icon className="h-12 w-12 text-secondary mb-4" />
                <CardTitle className="text-xl text-card-foreground">{program.title}</CardTitle>
                <CardDescription className="text-pretty">{program.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
