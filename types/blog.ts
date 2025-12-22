export type ContentBlock =
    | { type: "text"; content: string }
    | { type: "code"; lang: string; content: string }
    | { type: "terminal"; content: string }
    | { type: "heading"; content: string }
    | { type: "list"; items: string[] }

export interface BlogPost {
    title: string
    date: string
    description?: string // Description is optional in the record but present in the list
    content: ContentBlock[]
}

export interface BlogPostSummary {
    slug: string
    title: string
    description: string
    date: string
}
