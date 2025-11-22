"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { getServiceBySlug } from "@/lib/services-data"
import { ArrowLeft, Check } from "lucide-react"
import EmptyData from "@/components/empty-data"

export default function ServiceDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const service = getServiceBySlug(slug)

  if (!service) {
   return <EmptyData title="Service Not Found" linkText="Back to Services" linkHref="/services" />
  }

  const Icon = service.icon

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">

      {/* Back Button */}
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/services"
            className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Services
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">{service.title}</h1>
              <p className="text-lg text-muted-foreground mb-6">{service.fullDescription}</p>
              <button className="px-6 sm:px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                Get Started
              </button>
            </div>

            {/* Right Image */}
            <div className="relative h-64 sm:h-96 rounded-xl overflow-hidden border border-border">
              <img
                src={service.image || "/placeholder.svg"}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">Key Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, index) => (
              <div
                key={index}
                className="flex gap-4 p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors"
              >
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">Benefits</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {service.benefits.map((benefit, index) => (
              <div key={index} className="p-6 bg-card rounded-lg border border-border">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                    <Check className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-foreground">{benefit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">Technologies We Use</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {service.technologies.map((tech, index) => (
              <div
                key={index}
                className="p-4 bg-card rounded-lg border border-border text-center hover:border-primary/50 transition-colors"
              >
                <p className="font-semibold text-foreground">{tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss how we can help you with {service.title.toLowerCase()}
          </p>
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
            Contact Us
          </button>
        </div>
      </section>

    </main>
  )
}
