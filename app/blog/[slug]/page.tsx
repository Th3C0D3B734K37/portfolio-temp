import { Navigation } from "@/components/navigation"
import { Contact } from "@/components/contact"
import { ThemeProvider } from "@/components/theme-provider"
import Link from "next/link"
import { blogPosts, blogPostList } from "@/lib/blog-data"
import { BlogContentRenderer } from "@/components/blog/blog-content-renderer"

export function generateStaticParams() {
  return blogPostList.map((post) => ({
    slug: post.slug,
  }))
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = blogPosts[slug]

  if (!post) {
    return (
      <ThemeProvider>
        <div className="flex min-h-screen flex-col bg-background text-foreground">
          <Navigation />
          <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-20 md:px-8 lg:py-32">
            <div className="space-y-8">
              <p className="text-sm text-muted-foreground">post not found</p>
              <Link
                href="/blog"
                className="inline-block text-sm text-muted-foreground hover:text-[var(--accent-color)] transition-colors"
              >
                ← back to blog
              </Link>
            </div>
          </main>
        </div>
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-20 md:px-8 md:py-24 lg:py-32">
          <article className="space-y-12">
            {/* Header */}
            <header className="space-y-3">
              <h1 className="text-xl font-normal md:text-2xl">{post.title}</h1>
              <p className="text-xs text-muted-foreground/50">{post.date}</p>
            </header>

            {/* Content */}
            <BlogContentRenderer content={post.content} />

            {/* Navigation */}
            <div className="pt-8 border-t border-border">
              <Link
                href="/blog"
                className="inline-block text-sm text-muted-foreground hover:text-[var(--accent-color)] transition-colors"
              >
                ← back to blog
              </Link>
            </div>
          </article>
        </main>
        <div className="mx-auto w-full max-w-3xl px-5 md:px-8">
          <Contact />
        </div>
      </div>
    </ThemeProvider>
  )
}
