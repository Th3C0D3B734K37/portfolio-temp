// Keeping for reference but not used in Work component
import { ExternalLink, Github } from "lucide-react"

interface ProjectCardProps {
  title: string
  description: string
  tech: string[]
  status: "deployed" | "source" | "demo"
  year: string
  link: string
}

export function ProjectCard({ title, description, tech, status, year, link }: ProjectCardProps) {
  return (
    <a
      href={link}
      className="group relative flex flex-col justify-between border border-border bg-card p-8 transition-colors hover:border-foreground"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
          {status === "deployed" ? (
            <ExternalLink className="h-5 w-5 flex-shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
          ) : (
            <Github className="h-5 w-5 flex-shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
          )}
        </div>
        <p className="text-pretty leading-relaxed text-muted-foreground">{description}</p>
      </div>

      <div className="mt-8 space-y-3">
        <div className="flex flex-wrap gap-2">
          {tech.map((item) => (
            <span key={item} className="bg-muted px-3 py-1 text-xs font-medium uppercase tracking-wider">
              {item}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">{status}</span>
          <span className="text-xs uppercase tracking-wider text-muted-foreground">{year}</span>
        </div>
      </div>
    </a>
  )
}
