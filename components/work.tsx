const experiences = [
  {
    number: "01",
    title: "cybersecurity trainee",
    company: "tata strive",
    period: "aug 2025 – now",
    description:
      "setting up splunk queries that hopefully catch something useful. configuring wazuh agents and trying to make sense of endless sysmon logs. basically learning by doing (and breaking things).",
  },
  {
    number: "02",
    title: "security intern",
    company: "cyber secured india",
    period: "sep 2024 – jan 2025",
    description:
      "looked at logs from windows boxes and linux servers. found weird authentication patterns and matched them to mitre att&ck because frameworks exist for a reason. helped patch vulnerabilities when teams actually listened.",
  },
  {
    number: "03",
    title: "cybersecurity practitioner",
    company: "immersive labs",
    period: "sep 2024 – aug 2025",
    description:
      "135+ labs of simulated attacks, broken systems, and log analysis. wrote python and bash scripts to parse logs faster than manually reading them. tested defenses by trying to bypass them.",
  },
  {
    number: "04",
    title: "team manager",
    company: "def con group gurugram",
    period: "feb 2025 – aug 2025",
    description:
      "kept people organized and meetings from going off the rails. coordinated cybersecurity learning sessions and made sure everyone stayed on the same page.",
  },
  {
    number: "05",
    title: "embedded developer intern",
    company: "motiv-us innovation",
    period: "jun 2024 – sep 2024",
    description:
      "wrote firmware for microcontrollers and iot devices. different world but still about making hardware do what it's supposed to.",
  },
]

export function Work() {
  return (
    <section id="work" className="mb-24">
      <div className="mb-10 space-y-1">
        <h2 className="text-xl font-normal md:text-2xl">work</h2>
        <p className="text-xs text-muted-foreground">things i've done</p>
      </div>

      <div className="space-y-10">
        {experiences.map((exp) => (
          <div key={exp.number} className="group space-y-2">
            <div className="flex items-baseline gap-3 text-[13px]">
              <span className="text-muted-foreground">{exp.number}</span>
              <span className="font-normal">{exp.title}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 pl-9 text-xs text-muted-foreground">
              <span>{exp.company}</span>
              <span>·</span>
              <span>{exp.period}</span>
            </div>
            <p className="pl-9 text-[13px] leading-relaxed text-muted-foreground">{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
