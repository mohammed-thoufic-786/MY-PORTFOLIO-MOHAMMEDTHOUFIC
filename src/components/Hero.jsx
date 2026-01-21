export default function Hero() {
  return (
    <section
      id="home"
      className="h-[calc(100vh-80px)] flex flex-col justify-center items-center text-center px-6"
    >
      <h1 className="text-5xl md:text-6xl font-bold">
        Hi, I'm{" "}
        <span className="text-neon drop-shadow-[0_0_25px_#a855f7]">
          Mohammed Thoufic M
        </span>
      </h1>

      <p className="mt-4 text-lg opacity-80">
        Full Stack Developer
      </p>

      <div className="mt-8 flex gap-4">
        <button className="px-6 py-3 bg-neon rounded-full shadow-lg shadow-neon/50">
          Hire Me
        </button>

        <a href="/Mohammed_Thoufic_Resume.pdf" download>
                <button className="px-6 py-3 bg-neon rounded-full shadow-lg shadow-neon/50">
          
            Download CV
          </button>
        </a>
      </div>
    </section>
  )
}
