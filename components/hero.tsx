export function Hero() {
  return (
    <section id="hero" className="mb-16 pt-8 md:pt-12">
      <div className="space-y-6">
        <div className="space-y-3">
          <h1 className="text-2xl font-normal tracking-tight md:text-3xl">
            john.doe
          </h1>
          <p className="text-sm text-muted-foreground">
            full-stack developer · software engineering · san francisco
          </p>
        </div>

        <div className="max-w-xl space-y-3 text-[15px] leading-relaxed text-muted-foreground">
          <p>
            work primarily with react and next.js for building modern web applications, creating responsive user interfaces and seamless user experiences.
          </p>

          <p>
            focus on clean code architecture and best practices to build scalable applications. use typescript and modern tools to deliver robust solutions.
          </p>
        </div>

        <div className="inline-flex items-start gap-3 border-l-2 border-[var(--accent-color)] pl-4">
          <div className="space-y-1">
            <p className="text-sm text-foreground">always learning</p>
            <p className="text-xs text-muted-foreground">
              web development, system design, and emerging technologies
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
