"use client"

import { Navigation } from "@/components/navigation"
import { Contact } from "@/components/contact"
import { ThemeProvider } from "@/components/theme-provider"
import Link from "next/link"
import { blogPostList } from "@/lib/blog-data"
import { BlogCard } from "@/components/blog/blog-card"

export default function BlogPage() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-20 md:px-8 lg:py-32">
          <div className="space-y-12">
            <div className="space-y-2">
              <h1 className="text-xl font-normal">blog</h1>
              <p className="text-sm text-muted-foreground">random things i've learned or messed up with</p>
            </div>

            <div className="space-y-8">
              {blogPostList.map((post, index) => (
                <BlogCard key={post.slug} post={post} index={index} />
              ))}
            </div>

            <Link
              href="/"
              className="inline-block text-sm text-muted-foreground hover:text-[var(--accent-green)] transition-colors"
            >
              ← back home
            </Link>
          </div>
        </main>
        <div className="mx-auto w-full max-w-3xl px-5 md:px-8">
          <Contact />
        </div>
      </div>
    </ThemeProvider>
  )
}
