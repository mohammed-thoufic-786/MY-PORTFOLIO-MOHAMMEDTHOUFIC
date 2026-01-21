export default function Projects() {
  const projects = [
    {
      title: "Resume Analyzer using NLP",
      desc: "Built a Python-based NLP system that analyzes resumes and provides improvement suggestions aligned with current industry standards.",
      tech: "Python, NLP, Machine Learning",
    },
    {
      title: "Smart Shopping Trolley (IoT)",
      desc: "Developed an automated billing trolley that follows users, detects obstacles, and improves retail efficiency using IoT technologies.",
      tech: "IoT, Sensors, Embedded Systems",
    },
    {
      title: "Solar Tiller",
      desc: "Designed a sustainable solar-powered agricultural tiller to reduce manual labor and enhance farming productivity.",
      tech: "Solar Energy, Mechanical Design",
    },
  ]

  return (
    <section id="projects" className="py-20">
      <h2 className="text-center text-3xl font-bold">
        Featured <span className="text-neon">Projects</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-10 px-6">
        {projects.map((p, index) => (
          <div
            key={index}
            className="bg-zinc-900 p-6 rounded-xl hover:-translate-y-2 transition duration-300"
          >
            <h3 className="text-xl font-semibold">{p.title}</h3>

            <p className="opacity-70 mt-3 text-sm leading-relaxed">
              {p.desc}
            </p>

            <p className="mt-4 text-xs text-neon">
              Tech: {p.tech}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
