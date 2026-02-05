export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gray-950 text-white px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi, I’m <span className="text-blue-500">Sagar M H</span>
          </h1>

          <h2 className="mt-4 text-xl md:text-2xl text-gray-300">
            Java Developer | Full-Stack Engineer
          </h2>

          <p className="mt-6 text-gray-400 leading-relaxed max-w-xl">
            Passionate about crafting efficient backend systems and engaging frontend experiences.
            Skilled in Java, Spring Boot, React, and AWS. Always eager to learn and take on new challenges.
            Java Developer • Frontend Engineer • AWS Learner
          </p>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/Sagar_MH_Resume.pdf"
              download
              className="bg-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Download Resume
            </a>

            <a
              href="https://github.com/SaGaru007"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-600 px-6 py-3 rounded-lg hover:border-blue-500 transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/sagar-m-h-ba29322a6"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-600 px-6 py-3 rounded-lg hover:border-blue-500 transition"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <img
            src="/profile.png"
            alt="Sagar M H"
            className="w-72 h-72 object-cover rounded-2xl shadow-lg hidden md:block"
          />
        </div>

      </div>
    </section>
  );
}
