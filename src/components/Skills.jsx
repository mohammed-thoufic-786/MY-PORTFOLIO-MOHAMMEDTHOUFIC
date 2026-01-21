const skills = [
  { name: "HTML / CSS", level: "95%" },
  { name: "JavaScript", level: "50%" },
  { name: "React", level: "65%" },
  { name: "Node.js", level: "60%" },
  {name:"Python",level:"80%"},
]

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <h2 className="text-center text-3xl font-bold mb-10">
        My <span className="text-neon">Skills</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto px-6">
        {skills.map((s) => (
          <div key={s.name} className="bg-zinc-900 p-5 rounded-xl">
            <p>{s.name}</p>
            <div className="w-full h-2 bg-zinc-700 rounded mt-2">
              <div
                className="h-full bg-neon rounded"
                style={{ width: s.level }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
