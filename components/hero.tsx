export function Hero() {
  return (
    <section id="hero" className="mb-16 pt-8 md:pt-12">
      <div className="space-y-6">
        <div className="space-y-3">
          <h1 className="text-2xl font-normal tracking-tight md:text-3xl">
            gayathra bhatt
          </h1>
          <p className="text-sm text-muted-foreground">
            soc analyst, delhi
          </p>
        </div>

        <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-muted-foreground">
          <p>
            Mostly in Splunk dashboards and Wazuh alerts, separating signal from noise.When I’m not staring at logs, I’m breaking things in a lab to understand how they fail.
          </p>
         
          <p>
            Everything gets mapped to MITRE ATT&amp;CK. When GUIs slow me down, I automate the boring parts with scripts.
          </p>
        </div>

        <div className="inline-flex items-start gap-3 border-l-2 border-[var(--accent-green)] pl-4">
          <div className="space-y-1">
            <p className="text-sm text-foreground">135+ labs done</p>
            <p className="text-xs text-muted-foreground">
              still figuring things out
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
