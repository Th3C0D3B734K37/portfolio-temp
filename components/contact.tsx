import { Linkedin, Mail, Github } from "lucide-react"

export function Contact() {
  return (
    <footer className="border-t border-border py-6">
      <div className="flex flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-muted-foreground">
          <a
            href="mailto:john.doe@example.com"
            className="hover:text-[var(--accent-color)] transition-colors"
            aria-label="Email"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="https://linkedin.com/in/johndoe"
            className="hover:text-[var(--accent-color)] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/Th3C0D3B734K37/portfolio-temp/"
            className="hover:text-[var(--accent-color)] transition-colors"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>

        <div className="text-xs font-medium text-muted-foreground transition-colors hover:text-[var(--accent-color)] cursor-default">
          ॐ नमो भगवते वासुदेवाय
        </div>

        <p className="text-xs text-muted-foreground">Th3C0D3B734K37</p>
      </div>
    </footer>
  )
}
