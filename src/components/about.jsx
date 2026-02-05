export default function About() {
  return (
    <section
      id="about"   //THIS IS REQUIRED
      className="px-6 py-20 bg-gray-950 text-white"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold mb-10 text-blue-400">
          About Me
        </h2>

        <div className="border-l-4 border-blue-500 pl-6 text-gray-300 max-w-4xl">
          <p className="leading-relaxed">
            I am a Computer Science & Engineering graduate with hands-on
            experience in Java backend development and growing expertise
            in frontend technologies. I enjoy building real-world
            applications, working with APIs, and learning modern
            frameworks through practical projects.
          </p>

          <p className="mt-4 leading-relaxed">
            I focus on writing clean, efficient code and building
            scalable applications using Java, Spring Boot, SQL, and
            modern frontend tools like React and Tailwind CSS.
          </p>
        </div>

      </div>
    </section>
  );
}
