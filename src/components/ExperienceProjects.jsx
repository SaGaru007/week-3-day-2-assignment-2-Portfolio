export default function ExperienceProjects() {
  return (
    <section
      id="experience"   // ⭐ ADD THIS
      className="px-6 py-16 bg-gray-950 text-white"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold mb-12 text-blue-400">
          Experience & Projects
        </h2>

        {/* EXPERIENCE */}
        <div className="mb-14">
          <h3 className="text-2xl font-semibold mb-4">Experience</h3>

          <div className="border-l-4 border-blue-500 pl-6 text-gray-300">
            <h4 className="text-xl font-semibold text-white">
              Java Developer Trainee – Hulkhire Tech
            </h4>
            <p className="italic text-sm mb-3">
              Aug 2025 – Sep 2025
            </p>
            <p>
              Worked on Stripe payment integration, REST API development,
              and microservices-based backend systems using Java and
              Spring Boot. Focused on scalable backend design and
              clean API architecture.
            </p>
          </div>
        </div>

        {/* PROJECTS */}
        <div>
          <h3 className="text-2xl font-semibold mb-6">Projects</h3>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-blue-500 transition">
              <h4 className="text-xl font-semibold mb-2">
                Stripe Payment Integration System
              </h4>
              <p className="text-gray-400">
                Built a secure payment workflow using REST APIs,
                database integration, and AWS deployment.
                Implemented transaction handling and backend services
                using Java and Spring Boot.
              </p>
            </div>

            <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-blue-500 transition">
              <h4 className="text-xl font-semibold mb-2">
                Medicinal Plant Detection
              </h4>
              <p className="text-gray-400">
                Developed a CNN-based model to identify medicinal plants
                from images with real-time prediction support.
                Focused on accuracy, model training, and usability.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
