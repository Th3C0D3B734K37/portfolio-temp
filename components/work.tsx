const experiences = [
  {
    number: "01",
    title: "quantum sandwich physicist",
    company: "interdimensional deli corp",
    period: "jan 2024 – now",
    description:
      "researching parallel universe sandwich configurations. discovered that toast exists in 17 dimensions simultaneously. accidentally created a black hole made of peanut butter that consumed three parallel timelines.",
  },
  {
    number: "02",
    title: "professional cloud shaper",
    company: "atmospheric sculpture studios",
    period: "jun 2023 – dec 2023",
    description:
      "sculpting clouds into corporate logos using mind control and weather manipulation. successfully formed a 3-mile-wide mcdonald's golden arches over chicago. was sued by meteorologists for weather crimes.",
  },
  {
    number: "03",
    title: "time-traveling barista",
    company: "temporal coffee emporium",
    period: "jan 2023 – may 2023",
    description:
      "serving coffee to dinosaurs and future robots simultaneously. invented espresso that makes you experience yesterday's coffee tomorrow. accidentally caused the extinction of the dodo bird by serving them decaf.",
  },
  {
    number: "04",
    title: "emotional support potato",
    company: "vegetable therapy associates",
    period: "sep 2022 – dec 2022",
    description:
      "providing psychological counseling as a sentient potato. helped 234 clients overcome anxiety through potato-based wisdom. wrote bestselling book 'tuber therapy: finding your inner starch.'",
  },
  {
    number: "05",
    title: "intergalactic pizza delivery driver",
    company: "cosmic crust deliveries",
    period: "mar 2022 – aug 2022",
    description:
      "delivering pepperoni pizza to alien civilizations across 7 galaxies. discovered that martians prefer pineapple on pizza (controversial). once fought a space worm with a pizza cutter to deliver a supreme pizza.",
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
