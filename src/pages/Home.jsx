import { FaReact, FaNodeJs, FaDatabase, FaGitAlt } from "react-icons/fa";

export default function Home() {
  const skills = [
    {
      name: "Frontend Development",
      description:
        "Crafting responsive and dynamic UIs with React, Tailwind CSS, and modern frameworks.",
      icon: <FaReact className="text-blue-500 text-4xl" />,
    },
    {
      name: "Backend Development",
      description:
        "Designing scalable REST APIs with Node.js, Express, and handling server-side logic.",
      icon: <FaNodeJs className="text-green-600 text-4xl" />,
    },
    {
      name: "Database Management",
      description:
        "Experienced with relational (MySQL, PostgreSQL) and NoSQL (MongoDB) databases.",
      icon: <FaDatabase className="text-purple-600 text-4xl" />,
    },
    {
      name: "Version Control",
      description:
        "Proficient with Git and GitHub for collaboration, branching, and project management.",
      icon: <FaGitAlt className="text-orange-500 text-4xl" />,
    },
  ];

  return (
    <section className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="flex flex-col justify-center items-center h-[60vh] text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
          Welcome to My Portfolio
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-2xl leading-relaxed">
          Hi, I’m <span className="font-semibold text-blue-600">Kumar</span> — a
          passionate Full Stack Developer building modern, scalable, and user-friendly
          web applications.
        </p>
      </div>

      {/* Skills Section */}
      <div className="py-16 bg-gray-50 border-t border-gray-200">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">💡 Skills</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transform hover:-translate-y-1 transition duration-300"
            >
              <div className="flex justify-center mb-4">{skill.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                {skill.name}
              </h3>
              <p className="text-gray-600 text-sm text-center">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
