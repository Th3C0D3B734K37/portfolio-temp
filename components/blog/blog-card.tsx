"use client"

import Link from "next/link"
import { BlogPostSummary } from "@/types/blog"

interface BlogCardProps {
    post: BlogPostSummary
    index: number
}

export function BlogCard({ post, index }: BlogCardProps) {
    return (
        <article className="group space-y-2">
            <div className="flex items-baseline gap-4">
                <span className="text-xs text-muted-foreground/50 font-mono group-hover:text-[var(--accent-color)] transition-colors">{index + 1}.</span>
                <div className="flex-1 space-y-1">
                    <Link href={`/blog/${post.slug}`}>
                        <h2 className="text-[15px] font-normal group-hover:text-[var(--accent-color)] transition-colors cursor-pointer">
                            {post.title}
                        </h2>
                    </Link>
                    <p className="text-xs text-muted-foreground">{post.description}</p>
                    <p className="text-xs text-muted-foreground/50">{post.date}</p>
                </div>
            </div>
        </article>
    )
}
