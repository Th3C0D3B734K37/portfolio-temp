"use client"

import { Navigation } from "@/components/navigation"
import { ThemeProvider } from "@/components/theme-provider"
import { Contact } from "@/components/contact"
import Link from "next/link"
import { Github, Link2 } from "lucide-react"

type Project = {
  title: string
  timeframe?: string
  subtitle?: string
  description: string
  highlights?: string[]
  githubUrl?: string
  liveUrl?: string
  links?: { label: string; href: string }[]
}

const _projects: Project[] = [
  {
    title: "project 1",
    timeframe: "2025",
    subtitle: "web application",
    description:
      "a modern web application built with react and next.js featuring responsive design and user authentication.",
    highlights: [
      "react + next.js frontend",
      "node.js backend api",
      "postgresql database",
    ],
    githubUrl: "https://github.com/johndoe/project1",
    liveUrl: "https://project1.example.com",
  },
  {
    title: "project 2",
    timeframe: "2024 - 2025",
    subtitle: "mobile app",
    description:
      "cross-platform mobile application for task management with real-time synchronization.",
    highlights: [
      "react native development",
      "firebase backend",
      "real-time updates",
    ],
    githubUrl: "https://github.com/johndoe/project2",
    liveUrl: "https://project2.example.com",
  },
  {
    title: "project 3",
    timeframe: "2024",
    subtitle: "api service",
    description:
      "restful api service for data processing and analytics with automated deployment.",
    highlights: [
      "python flask api",
      "docker containerization",
      "aws deployment",
    ],
    githubUrl: "https://github.com/johndoe/project3",
    liveUrl: "https://project3.example.com",
  },
]

export default function ProjectsPage() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-20 md:px-8 md:py-24 lg:py-28">
          <div className="mb-12 md:mb-16">
            <h1 className="text-2xl md:text-3xl font-normal mb-3 lg:text-4xl">projects</h1>
            <p className="text-xs md:text-sm text-muted-foreground">
              things i built to learn, automate, or make my soc life easier
            </p>
          </div>

          <div className="space-y-10 md:space-y-12">
            {_projects.map((project, index) => (
              <div key={project.title} className="group space-y-2">
                <div className="grid grid-cols-1 gap-2 md:grid-cols-[7fr_3fr] md:gap-6">
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <span className="text-xs font-mono text-muted-foreground/60 group-hover:text-[var(--accent-color)] transition-colors mt-[2px]">
                        {index + 1}.
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-6 flex-wrap">
                          <h2 className="text-lg font-normal break-words flex-1">{project.title}</h2>
                          {(project.githubUrl?.trim() || project.liveUrl?.trim()) ? (
                            <div className="flex items-center gap-x-2 gap-y-2 text-sm flex-shrink-0">
                              {project.githubUrl?.trim() ? (
                                <a
                                  href={project.githubUrl}
                                  aria-label="GitHub repository"
                                  className="inline-flex items-center text-foreground hover:text-[var(--accent-color)] transition-colors"
                                >
                                  <Github className="h-4 w-4" />
                                </a>
                              ) : null}

                              {project.githubUrl?.trim() && project.liveUrl?.trim() ? (
                                <span className="text-muted-foreground/70">|</span>
                              ) : null}

                              {project.liveUrl?.trim() ? (
                                <a
                                  href={project.liveUrl}
                                  aria-label="Live project link"
                                  className="inline-flex items-center text-foreground hover:text-[var(--accent-color)] transition-colors"
                                >
                                  <Link2 className="h-4 w-4" />
                                </a>
                              ) : null}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    {project.subtitle ? (
                      <p className="text-xs text-muted-foreground mb-3">{project.subtitle}</p>
                    ) : null}
                  </div>

                  <div className="flex items-baseline gap-2 md:justify-end">
                  </div>
                </div>

                <p className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl">
                  {project.description}
                </p>

                {project.highlights && project.highlights.length > 0 ? (
                  <ul className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl list-disc pl-4 space-y-1">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}

                {project.links && project.links.length > 0 ? (
                  <div className="pt-1 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="text-foreground hover:text-[var(--accent-color)] transition-colors underline decoration-1 underline-offset-4 whitespace-nowrap"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}

            <div className="pt-4">
              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-[var(--accent-color)] transition-colors inline-flex items-center gap-2"
              >
                ← back home
              </Link>
            </div>
          </div>
        </main>
        <div className="mx-auto w-full max-w-3xl px-5 md:px-8">
          <Contact />
        </div>
      </div>
    </ThemeProvider>
  )
}
