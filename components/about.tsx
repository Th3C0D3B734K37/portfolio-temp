const skillCategories = [
  {
    category: "siem & monitoring",
    skills: "splunk, wazuh, osquery",
  },
  {
    category: "endpoint security",
    skills: "sysmon, windows event logs, linux audit logs, edr concepts",
  },
  {
    category: "network analysis",
    skills: "wireshark, tcpdump, nmap, snort, netcat",
  },
  {
    category: "scripting",
    skills: "python, bash, powershell",
  },
  {
    category: "frameworks",
    skills: "mitre att&ck, nist csf",
  },
]

export function About() {
  return (
    <section id="about" className="mb-24">
      <div className="mb-10 space-y-1">
        <h2 className="text-xl font-normal md:text-2xl">skills</h2>
        <p className="text-xs text-muted-foreground">stuff i use</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {skillCategories.map((item) => (
          <div key={item.category} className="space-y-2">
            <h3 className="text-[13px] font-normal">{item.category}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">{item.skills}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
