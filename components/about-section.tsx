"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Award, Users, Lightbulb, Globe } from "lucide-react"

export default function AboutSection() {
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

  const values = [
    {
      icon: Award,
      title: "Academic Excellence",
      description: "Rigorous programs designed to challenge and inspire",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Cutting-edge research and creative problem-solving",
    },
    {
      icon: Users,
      title: "Community",
      description: "Diverse, inclusive environment fostering collaboration",
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Preparing leaders for worldwide challenges",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-muted">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className={`transition-all duration-800 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 text-balance">
              About Excellence University
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                For over 150 years, Excellence University has been at the forefront of higher education, fostering
                innovation, critical thinking, and leadership development.
              </p>
              <p>
                Our mission is to provide transformative educational experiences that prepare students to become ethical
                leaders and engaged citizens in an interconnected world.
              </p>
              <p>
                Accredited by the Higher Learning Commission, we maintain the highest standards of academic excellence
                while embracing diversity and promoting inclusive learning environments.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className={`transition-all duration-800 delay-200 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <img
              src="/modern-university-library-with-students-studying--.jpg"
              alt="Students in University Library"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-16">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-primary mb-12">Our Core Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className={`p-6 text-center hover:shadow-lg transition-all duration-300 ${
                  isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <value.icon className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-card-foreground mb-2">{value.title}</h4>
                <p className="text-muted-foreground text-pretty">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
