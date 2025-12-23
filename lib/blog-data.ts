import { BlogPost, BlogPostSummary } from "@/types/blog"
import { blog1 } from "@/content/blog/blog1"
import { blog2 } from "@/content/blog/blog2"
import { blog3 } from "@/content/blog/blog3"
import { blog4 } from "@/content/blog/blog4"

export const blogPosts: Record<string, BlogPost> = {
  "blog1": blog1,
  "blog2": blog2,
  "blog3": blog3,
  "blog4": blog4,
}

export const blogPostList: BlogPostSummary[] = Object.entries(blogPosts).map(
  ([slug, post]) => ({
    slug,
    title: post.title,
    description: post.description || "",
    date: post.date,
  })
)
