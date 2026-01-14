"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"

export default function StatisticsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [counters, setCounters] = useState([0, 0, 0, 0])
  const sectionRef = useRef<HTMLElement>(null)

  const stats = [
    { value: 150, label: "Years of Excellence", suffix: "+" },
    { value: 25000, label: "Alumni Worldwide", suffix: "+" },
    { value: 95, label: "Job Placement Rate", suffix: "%" },
    { value: 200, label: "Research Awards", suffix: "+" },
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
    if (isVisible) {
      stats.forEach((stat, index) => {
        let start = 0
        const end = stat.value
        const duration = 2000
        const increment = end / (duration / 16)

        const timer = setInterval(() => {
          start += increment
          if (start >= end) {
            start = end
            clearInterval(timer)
          }
          setCounters((prev) => {
            const newCounters = [...prev]
            newCounters[index] = Math.floor(start)
            return newCounters
          })
        }, 16)

        return () => clearInterval(timer)
      })
    }
  }, [isVisible])

  return (
    <section ref={sectionRef} className="section-padding bg-primary text-primary-foreground">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance transition-all duration-800 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Our Achievements
          </h2>
          <p
            className={`text-xl max-w-3xl mx-auto text-pretty opacity-90 transition-all duration-800 delay-200 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            Numbers that reflect our commitment to excellence and the success of our community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card
              key={stat.label}
              className={`bg-white/10 border-white/20 hover:bg-white/20 transition-all duration-300 ${
                isVisible ? "animate-count-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2 text-white">
                  {counters[index].toLocaleString()}
                  {stat.suffix}
                </div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
