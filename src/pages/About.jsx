import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { useState } from "react";

function About() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    mail: '',
    description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitMessage('Message sent successfully!');
        setFormData({
          name: '',
          phone: '',
          mail: '',
          description: ''
        });
      } else {
        setSubmitMessage('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.log(error)
      setSubmitMessage('Error sending message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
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

      <section className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {/* Experience */}
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-indigo-500 mb-4">Experience</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text">Backend Developer Intern</h3>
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

      {/* Contact Me Form */}
      <section className="mt-12 max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-indigo-500 mb-6 text-center">Contact Me</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Your phone number"
              />
            </div>
          </div>
          <div>
            <label htmlFor="mail" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="mail"
              value={formData.mail}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="your.email@example.com"
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-vertical"
              placeholder="Tell me about your project or inquiry..."
            ></textarea>
          </div>
          <div className="text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </div>
          {submitMessage && (
            <div className={`text-center p-3 rounded-lg ${submitMessage.includes('successfully')
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
              }`}>
              {submitMessage}
            </div>
          )}
        </form>
      </section>

      {/* Contact */}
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
          <a href="https://www.linkedin.com/in/kumar-s-22a43628a" target="_blank" className="flex items-center space-x-3 hover:text-indigo-600">
            <FaLinkedin className="text-indigo-500 text-xl" />
            <span>linkedin.com/kumar</span>
          </a>
        </div>
      </section>
    </div>
  );
}

export default About;
