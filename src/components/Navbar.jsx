const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1
          onClick={() => scrollTo("home")}
          className="text-xl font-bold text-neon cursor-pointer"
        >
          MY PORTFOLIO
        </h1>

        <ul className="hidden md:flex gap-6 text-sm">
          <li onClick={() => scrollTo("home")} className="cursor-pointer hover:text-neon">Home</li>
          <li onClick={() => scrollTo("about")} className="cursor-pointer hover:text-neon">About</li>
          <li onClick={() => scrollTo("skills")} className="cursor-pointer hover:text-neon">Skills</li>
          <li onClick={() => scrollTo("projects")} className="cursor-pointer hover:text-neon">Projects</li>
          <li onClick={() => scrollTo("contact")} className="cursor-pointer hover:text-neon">Contact</li>
        </ul>
      </div>
    </nav>
  )
}
