const certifications = [
  {
    number: "01",
    title: "certified network security practitioner",
    issuer: "the secops group",
    date: "dec 2025",
  },
  {
    number: "02",
    title: "osintcon 2025 certificate",
    issuer: "osintcon",
    date: "nov 2025",
  },
  {
    number: "03",
    title: "cybersecurity student certificate",
    issuer: "stratosphere laboratory",
    date: "feb 2025",
  },
  {
    number: "04",
    title: "immersive labs cpe certification",
    issuer: "immersive labs",
    date: "aug 2024",
  },
  {
    number: "05",
    title: "pre-security certification",
    issuer: "tryhackme",
    date: "aug 2024",
  },
]

export function Certifications() {
  return (
    <section id="certifications" className="mb-24">
      <div className="mb-10 space-y-1">
        <h2 className="text-xl font-normal md:text-2xl">certs</h2>
        <p className="text-xs text-muted-foreground">papers i've collected</p>
      </div>

      <div className="space-y-6">
        {certifications.map((cert) => (
          <div key={cert.number} className="space-y-1">
            <div className="flex items-baseline gap-3 text-[13px]">
              <span className="text-muted-foreground">{cert.number}</span>
              <span className="font-normal">{cert.title}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 pl-9 text-xs text-muted-foreground">
              <span>{cert.issuer}</span>
              <span>·</span>
              <span>{cert.date}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
