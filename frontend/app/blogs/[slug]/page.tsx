"use client"

import Link from "next/link"
import Image from "next/image"
import { getBlogPost, blogPosts } from "@/lib/blogs"
import { Calendar, Clock, Share2 } from "lucide-react"
import { useParams } from "next/navigation"
import EmptyData from "@/components/empty-data"

export default function BlogDetailPage() {
    const params = useParams<{ slug: string }>();

  const post = getBlogPost(params.slug)

  if (!post) {
    return <EmptyData title="Blog Post Not Found" linkText="Back to Blog" linkHref="/blogs" />
  }

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3)

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Hero Image */}
      <div className="relative h-96 w-full overflow-hidden sm:h-[500px]">
        <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" priority />
      </div>

      {/* Article Content */}
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Meta Info */}
        <div className="mb-8 border-b border-border pb-8">
          <div className="mb-4 inline-block rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent">
            {post.category}
          </div>
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">{post.title}</h1>
          <p className="mb-6 text-xl text-muted-foreground">{post.excerpt}</p>

          {/* Author and Meta */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Image
                src={post.authorImage || "/placeholder.svg"}
                alt={post.author}
                width={48}
                height={48}
                className="rounded-full"
              />
              <div>
                <p className="font-semibold">{post.author}</p>
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {post.readTime} min read
                  </span>
                </div>
              </div>
            </div>

            {/* Share Button */}
            <button className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 transition-colors hover:bg-card">
              <Share2 className="h-4 w-4" />
              Share
            </button>
          </div>
        </div>

        {/* Article Body */}
        <div className="prose prose-invert max-w-none space-y-6 text-foreground dark:prose-invert">
          {post.content.split("\n\n").map((paragraph, index) => {
            if (paragraph.startsWith("##")) {
              return (
                <h2 key={index} className="mt-8 text-2xl font-bold">
                  {paragraph.replace("## ", "")}
                </h2>
              )
            }
            if (paragraph.startsWith("-")) {
              const items = paragraph.split("\n").filter((item) => item.startsWith("-"))
              return (
                <ul key={index} className="space-y-2 pl-6">
                  {items.map((item, i) => (
                    <li key={i} className="list-disc text-muted-foreground">
                      {item.replace("- ", "")}
                    </li>
                  ))}
                </ul>
              )
            }
            if (paragraph.match(/^\d+\./)) {
              const items = paragraph.split("\n").filter((item) => item.match(/^\d+\./))
              return (
                <ol key={index} className="space-y-2 pl-6">
                  {items.map((item, i) => (
                    <li key={i} className="list-decimal text-muted-foreground">
                      {item.replace(/^\d+\.\s*/, "")}
                    </li>
                  ))}
                </ol>
              )
            }
            return (
              <p key={index} className="text-lg leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            )
          })}
        </div>

        {/* Tags */}
        <div className="mt-12 border-t border-border pt-8">
          <h3 className="mb-4 font-semibold">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-border bg-card py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-3xl font-bold">Related Articles</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  href={`/blogs/${relatedPost.id}`}
                  className="group overflow-hidden rounded-lg border border-border transition-all hover:border-accent hover:shadow-lg"
                >
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={relatedPost.image || "/placeholder.svg"}
                      alt={relatedPost.title}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="mb-2 font-bold group-hover:text-accent">{relatedPost.title}</h3>
                    <p className="text-sm text-muted-foreground">{relatedPost.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  )
}
