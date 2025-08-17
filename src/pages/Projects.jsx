import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faChrome } from "@fortawesome/free-brands-svg-icons";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Full-Stack Quiz Application",
      description:
        "A feature-rich quiz platform with user authentication, real-time scoring, leaderboards, and analytics.",
      tech: "React, Node.js, Express.js, MySQL",
      github: "https://github.com/kumar-github1/quiz-app-fullstack",
      demo: "https://quiz-app-demo.vercel.app", // replace if hosted
    },
    {
      id: 2,
      title: "To-Do List Web Application",
      description:
        "A full-stack MERN application supporting CRUD operations with a responsive UI for efficient task management.",
      tech: "React.js, Node.js, Express.js, MongoDB",
      github: "https://github.com/kumar-github1/to-do",
      demo: "https://todo-app-demo.vercel.app", // replace if hosted
    },
    {
      id: 3,
      title: "Smart Traffic Management System",
      description:
        "Hackathon-winning project to reduce emergency response times using YOLOv5 vision model, RFID sensors, and a real-time control dashboard.",
      tech: "Python, YOLOv5, Tkinter, RFID",
      github: "https://github.com/kumar-github1/smart-traffic-system", // placeholder
      demo: "",
    },
  ];

  return (
    <section className="py-16 bg-gray-50" id="projects">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
        🚀 Projects
      </h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white shadow-lg p-6 rounded-xl hover:shadow-2xl transition flex flex-col justify-between"
          >
            {/* Project Info */}
            <div>
              <h2 className="text-2xl font-semibold mb-3 text-gray-900">
                {project.title}
              </h2>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <p className="text-sm text-gray-500 font-medium">
                Tech: {project.tech}
              </p>
            </div>

            {/* Links */}
            <div className="flex gap-4 mt-6">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-800 hover:text-black"
                >
                  <FontAwesomeIcon icon={faGithub} size="lg" />
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800"
                >
                  <FontAwesomeIcon icon={faChrome} size="lg" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
