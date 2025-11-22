"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { servicesData } from "@/lib/services-data"
import Breadcrumb from "@/components/breadcrumb"

export default function ServicesPage() {

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">

      <Breadcrumb
        title="Our Services"
        description="Comprehensive solutions tailored to your business needs"
      />
    
      {/* Services Grid */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {servicesData.map((service) => {
              const Icon = service.icon
              return (
                <Link key={service.slug} href={`/services/${service.slug}`}>
                  <div className="h-full p-6 sm:p-8 bg-card rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 cursor-pointer group">
                    <Icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground mb-4">{service.shortDescription}</p>
                    <div className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
