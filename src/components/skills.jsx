export default function Skills() {
  return (
    <section className="bg-[#020617] py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold mb-12 text-blue-400">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-[#0f172a] p-8 rounded-xl text-center">
            <h3 className="text-xl font-semibold text-white">Backend</h3>
            <p className="text-gray-400 mt-3">
              Java, Spring Boot, REST APIs, Microservices
            </p>
          </div>

          <div className="bg-[#0f172a] p-8 rounded-xl text-center">
            <h3 className="text-xl font-semibold text-white">Frontend</h3>
            <p className="text-gray-400 mt-3">
              React, Tailwind CSS, NextJS, HTML, CSS, Javscript
            </p>
          </div>

          <div className="bg-[#0f172a] p-8 rounded-xl text-center">
            <h3 className="text-xl font-semibold text-white">Cloud</h3>
            <p className="text-gray-400 mt-3">
              AWS, EC2, S3, VPC, IAM, Docker
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}
