import myImage from "../assets/me.jpg"

export default function Contact() {
  return (
    <section id="contact" className="py-20 text-center">
      <img src={myImage} alt="My Photo" className="profile-img mx-auto mb-6" />

      <h2 className="text-3xl font-bold">
        Get In <span className="text-neon">Touch</span>
      </h2>

      <form className="max-w-md mx-auto mt-8 flex flex-col gap-4 px-6">
        <input className="p-3 bg-zinc-900 rounded" placeholder="Name" />
        <input className="p-3 bg-zinc-900 rounded" placeholder="Email" />
        <textarea className="p-3 bg-zinc-900 rounded" placeholder="Message" />
        <button className="bg-neon py-3 rounded-full">
          Send Message
        </button>
      </form>
    </section>
  )
}
