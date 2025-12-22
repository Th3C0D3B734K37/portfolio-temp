"use client"

import { ContentBlock } from "@/types/blog"
import { CopyButton } from "@/components/copy-button"

interface BlogContentRendererProps {
    content: ContentBlock[]
}

export function BlogContentRenderer({ content }: BlogContentRendererProps) {
    return (
        <div className="space-y-6 md:space-y-8">
            {content.map((block, index) => {
                if (block.type === "text") {
                    return (
                        <p key={index} className="text-sm leading-relaxed text-foreground/90 md:text-[15px]">
                            {block.content}
                        </p>
                    )
                }

                if (block.type === "heading") {
                    return (
                        <h2 key={index} className="pt-4 md:pt-6 text-base md:text-lg font-normal text-foreground">
                            {block.content}
                        </h2>
                    )
                }

                if (block.type === "list") {
                    return (
                        <ul key={index} className="space-y-2 text-sm md:text-[15px] text-foreground/90">
                            {block.items.map((item, i) => (
                                <li key={i} className="pl-4">
                                    <span className="text-[var(--accent-green)]">→</span> {item}
                                </li>
                            ))}
                        </ul>
                    )
                }

                if (block.type === "code") {
                    return (
                        <div key={index} className="group relative">
                            <CopyButton text={block.content} />
                            <div className="absolute right-12 top-2 text-[10px] uppercase tracking-wider text-muted-foreground/40">
                                {block.lang}
                            </div>
                            <pre className="overflow-x-auto rounded-none border border-border bg-muted/30 p-3 md:p-4 text-xs md:text-[13px] leading-relaxed">
                                <code className="font-mono text-foreground/80">{block.content}</code>
                            </pre>
                        </div>
                    )
                }

                if (block.type === "terminal") {
                    return (
                        <div key={index} className="relative group">
                            <CopyButton text={block.content} />
                            <div className="absolute right-12 top-2 text-[10px] uppercase tracking-wider text-muted-foreground/40">
                                terminal
                            </div>
                            <pre className="overflow-x-auto rounded-none border border-border bg-card p-3 md:p-4 text-xs md:text-[13px] leading-relaxed">
                                <code className="font-mono text-[var(--accent-green)]">{block.content}</code>
                            </pre>
                        </div>
                    )
                }

                return null
            })}
        </div>
    )
}
