import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function About() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 py-12 px-6">
      {/* Header */}
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-indigo-600 mb-4">About Me</h1>
        <p className="text-lg max-w-2xl mx-auto text-gray-600">
          I’m Kumar — a passionate <span className="font-semibold">Software Developer</span> currently working as an
          <span className="font-semibold"> Intern at C1X Inc.</span>, specializing as a backend developer.
          I build robust and scalable systems powering the AdTech industry, handling millions of requests daily.
        </p>
      </section>

      {/* Experience & Education */}
      <section className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {/* Experience */}
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-indigo-500 mb-4">Experience</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold">Backend Developer Intern</h3>
              <p className="text-sm text-gray-500">C1X Inc • 2024 - Present</p>
              <ul className="list-disc list-inside text-gray-600 mt-2">
                <li>Building robust backend systems for AdTech industry</li>
                <li>Worked on high-performance APIs handling millions of requests daily</li>
                <li>Collaborated with senior engineers to enhance system scalability</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-indigo-500 mb-4">Education</h2>
          <div>
            <h3 className="text-xl font-semibold">Bachelor of Technology in Information Technology</h3>
            <p className="text-sm text-gray-500">Government College Of Technology - Coimbatore • 2022 - 2026</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="mt-12 max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-indigo-500 mb-6 text-center">Contact & Profiles</h2>
        <div className="grid md:grid-cols-2 gap-6 text-gray-700">
          <a href="mailto:kumarsssdsk@gmail.com" className="flex items-center space-x-3 hover:text-indigo-600">
            <FaEnvelope className="text-indigo-500 text-xl" />
            <span>kumarsssdsk@gmail.com</span>
          </a>
          <a href="tel:+916380727086" className="flex items-center space-x-3 hover:text-indigo-600">
            <FaPhone className="text-indigo-500 text-xl" />
            <span>+91 63807 27086</span>
          </a>
          <a href="https://github.com/kumar-github1" target="_blank" className="flex items-center space-x-3 hover:text-indigo-600">
            <FaGithub className="text-indigo-500 text-xl" />
            <span>github.com/kumar-github1</span>
          </a>
          <a href="https://leetcode.com/u/kumars_" target="_blank" className="flex items-center space-x-3 hover:text-indigo-600">
            <SiLeetcode className="text-indigo-500 text-xl" />
            <span>leetcode.com/u/kumars_</span>
          </a>
          <a href="https://linkedin.com" target="_blank" className="flex items-center space-x-3 hover:text-indigo-600">
            <FaLinkedin className="text-indigo-500 text-xl" />
            <span>linkedin.com</span>
          </a>
        </div>
      </section>
    </div>
  );
}

export default About;
