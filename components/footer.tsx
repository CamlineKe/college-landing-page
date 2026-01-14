"use client"

import { GraduationCap, Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Academic Programs", href: "#programs" },
    { name: "Admissions", href: "#admissions" },
    { name: "Campus Life", href: "#campus-life" },
    { name: "Research", href: "#" },
    { name: "Alumni", href: "#" },
  ]

  const resources = [
    { name: "Student Portal", href: "#" },
    { name: "Library", href: "#" },
    { name: "Career Services", href: "#" },
    { name: "Financial Aid", href: "#" },
    { name: "Academic Calendar", href: "#" },
    { name: "Course Catalog", href: "#" },
  ]

  const policies = [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Accessibility", href: "#" },
    { name: "Non-Discrimination", href: "#" },
    { name: "Title IX", href: "#" },
    { name: "Campus Safety", href: "#" },
  ]

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ]

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* University Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-6">
                <GraduationCap className="h-8 w-8 text-secondary" />
                <span className="text-xl font-bold">Excellence University</span>
              </div>
              <p className="text-primary-foreground/80 mb-6 text-pretty">
                Shaping tomorrow's leaders through innovative education, groundbreaking research, and community
                engagement for over 150 years.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-secondary flex-shrink-0" />
                  <span className="text-sm text-primary-foreground/80">
                    123 University Avenue, Excellence City, EC 12345
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-secondary flex-shrink-0" />
                  <span className="text-sm text-primary-foreground/80">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-secondary flex-shrink-0" />
                  <span className="text-sm text-primary-foreground/80">info@excellence.edu</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Resources</h3>
              <ul className="space-y-3">
                {resources.map((resource) => (
                  <li key={resource.name}>
                    <a
                      href={resource.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200 text-sm"
                    >
                      {resource.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Policies & Social */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Policies</h3>
              <ul className="space-y-3 mb-8">
                {policies.map((policy) => (
                  <li key={policy.name}>
                    <a
                      href={policy.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200 text-sm"
                    >
                      {policy.name}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Social Media */}
              <div>
                <h4 className="text-sm font-semibold mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-primary-foreground/80">
              © {currentYear} Excellence University. All rights reserved.
            </p>
            <p className="text-sm text-primary-foreground/80">Accredited by the Higher Learning Commission</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
