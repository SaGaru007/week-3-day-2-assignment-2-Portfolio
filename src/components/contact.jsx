export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-12 text-blue-400">Contact ME</h2>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-4 text-gray-300">
          <p><strong>Phone:</strong> +91 9353240072</p>
          <p><strong>Email:</strong> sagarhadapad200@gmail.com</p>
          <p><strong>Location:</strong> Hubli, Karnataka, India</p>
        </div>
        <form className="space-y-4">
          <input type="text" placeholder="Your Name" className="w-full p-3 rounded bg-gray-800 border border-gray-700" />
          <input type="email" placeholder="Your Email" className="w-full p-3 rounded bg-gray-800 border border-gray-700" />
          <textarea rows="4" placeholder="Message" className="w-full p-3 rounded bg-gray-800 border border-gray-700"></textarea>
          <button className="w-full py-3 bg-blue-400 rounded font-semibold hover:bg-blue-400">Send Message</button>
        </form>
      </div>
    </section>
  )
}
