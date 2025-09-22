import { useEffect } from "react";
import { useState } from "react";
import { FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaEdit, FaTrash, FaPlus, FaTimes } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const iconMap = {
  "FaReact": <FaReact className="text-blue-500 text-4xl" />,
  "FaNodeJs": <FaNodeJs className="text-green-600 text-4xl" />,
  "FaDatabase": <FaDatabase className="text-purple-600 text-4xl" />,
  "FaGitAlt": <FaGitAlt className="text-orange-500 text-4xl" />,
};

export default function Home() {
  const [skills, setSkills] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: ''
  });
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchSkills();
  }, [])

  const fetchSkills = () => {
    fetch("http://localhost:5000/api/skills")
      .then(res => res.json())
      .then(res => setSkills(res))
      .catch(err => console.log(err));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const openModal = (skill = null) => {
    if (skill) {
      setEditingSkill(skill);
      setFormData({
        name: skill.name,
        description: skill.description,
        icon: skill.icon
      });
    } else {
      setEditingSkill(null);
      setFormData({
        name: '',
        description: '',
        icon: ''
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingSkill(null);
    setFormData({
      name: '',
      description: '',
      icon: ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const url = editingSkill
        ? `http://localhost:5000/api/skills/${editingSkill._id}`
        : 'http://localhost:5000/api/skills';

      const method = editingSkill ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        fetchSkills();
        closeModal();
      } else {
        console.error('Failed to save skill');
      }
    } catch (error) {
      console.error('Error saving skill:', error);
    }
  };

  const handleDelete = async (skillId) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://localhost:5000/api/skills/${skillId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          fetchSkills();
        } else {
          console.error('Failed to delete skill');
        }
      } catch (error) {
        console.error('Error deleting skill:', error);
      }
    }
  };

  return (
    <section className="min-h-screen bg-white">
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
        <div className="flex justify-between items-center mb-12 max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900">💡 Skills</h2>
          {isAdmin && (
            <button
              onClick={() => openModal()}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              <FaPlus /> Add Skill
            </button>
          )}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
          {skills.length > 0 ? skills.map((skill, idx) => (
            <div
              key={skill._id}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transform hover:-translate-y-1 transition duration-300 relative"
            >
              {/* Admin Controls */}
              {isAdmin && (
                <div className="absolute top-2 right-2 flex gap-1">
                  <button
                    onClick={() => openModal(skill)}
                    className="text-blue-600 hover:text-blue-800 p-1"
                  >
                    <FaEdit size="14" />
                  </button>
                  <button
                    onClick={() => handleDelete(skill._id)}
                    className="text-red-600 hover:text-red-800 p-1"
                  >
                    <FaTrash size="14" />
                  </button>
                </div>
              )}

              <div className="flex justify-center mb-4">{iconMap[skill.icon]}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                {skill.name}
              </h3>
              <p className="text-gray-600 text-sm text-center">{skill.description}</p>
            </div>
          ))
            :
            <p className="text-center text-gray-500 col-span-full">Loading skills...</p>
          }
        </div>
      </div>

      {/* Skills Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">
                {editingSkill ? 'Edit Skill' : 'Add New Skill'}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Skill Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Icon (React Icon Name)
                </label>
                <select
                  name="icon"
                  value={formData.icon}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select an icon</option>
                  <option value="FaReact">FaReact (React)</option>
                  <option value="FaNodeJs">FaNodeJs (Node.js)</option>
                  <option value="FaDatabase">FaDatabase (Database)</option>
                  <option value="FaGitAlt">FaGitAlt (Git)</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  {editingSkill ? 'Update' : 'Add'} Skill
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
