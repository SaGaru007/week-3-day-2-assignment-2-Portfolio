export default function Education() {

  return (
    <section className="px-6 py-20 bg-gray-950 text-white"  id="education">
      
      <div className="max-w-6xl mx-auto">

        {/* SECTION TITLE */}
        <h2 className="text-3xl font-bold mb-10 text-blue-400">
          Education
        </h2>

        {/* EDUCATION CARD */}
        <div className="border-l-4 border-blue-500 pl-6 text-gray-300">
          <h3 className="text-2xl font-semibold text-white">
            Alva’s Institute of Engineering and Technology
          </h3>

          <p className="mt-1 text-lg">
            B.E. in Computer Science & Engineering
          </p>

          <p className="italic text-sm text-gray-400 mt-1">
            2021 – 2025 | VTU – Belgaum
          </p>

          <p className="mt-3 text-gray-300">
            CGPA: <span className="text-white font-medium">7.44 / 10</span>
          </p>
        </div>

      </div>
    </section>
  );
}
