"use client"

import Link from "next/link"
import Image from "next/image"
import { blogPosts } from "@/lib/blogs"
import { Calendar, Clock } from "lucide-react"
import Breadcrumb from "@/components/breadcrumb"

export default function BlogPage() {


  return (
    <div className="min-h-screen bg-background text-foreground">
        {/* Breadcrumb */}
      <Breadcrumb
         title="Our Pleasure Time"
         description="Insights, tips, and stories from our team"
      />

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blogs/${post.id}`}
              className="group flex flex-col overflow-hidden rounded-lg border border-border transition-all hover:border-accent hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="mb-2 text-xl font-bold group-hover:text-accent">{post.title}</h2>
                  <p className="mb-4 line-clamp-2 text-muted-foreground">{post.excerpt}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {post.readTime} min
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
