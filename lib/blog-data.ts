import { BlogPost, BlogPostSummary } from "@/types/blog"
import { unixYesCommand } from "@/content/blog/unix-yes-command"
import { homeSocLab } from "@/content/blog/home-soc-lab"
import { mitreAttack } from "@/content/blog/mitre-attack"
import { pythonSecurity } from "@/content/blog/python-security"

export const blogPosts: Record<string, BlogPost> = {
  "unix-yes-command": unixYesCommand,
  "home-soc-lab": homeSocLab,
  "mitre-attack": mitreAttack,
  "python-security": pythonSecurity,
}

export const blogPostList: BlogPostSummary[] = Object.entries(blogPosts).map(
  ([slug, post]) => ({
    slug,
    title: post.title,
    description: post.description || "",
    date: post.date,
  })
)
