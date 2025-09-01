import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FaSignOutAlt, FaUser } from "react-icons/fa";
import "./App.css";

function AppContent() {
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/40">
    
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-white/20 shadow-lg shadow-black/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="flex-shrink-0 group">
                <span className="text-3xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300 cursor-pointer drop-shadow-sm">
                  Kumar
                </span>
              </div>

              <nav className="hidden md:flex items-center space-x-1">
                {isAuthenticated ? (
                  <>
                    {[
                      { name: "Home", path: "/" },
                      { name: "About", path: "/about" },
                      { name: "Projects", path: "/projects" },
                    ].map((link) => (
                      <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                          `group relative px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${isActive
                            ? "text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/25"
                            : "text-gray-700 hover:text-blue-600 hover:bg-white/60 hover:shadow-md"
                          }`
                        }
                      >
                        {link.name}
                      
                        <span
                          className={`absolute left-1/2 bottom-1 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 transform -translate-x-1/2 ${({ isActive }) => isActive ? "w-0" : "w-0 group-hover:w-3/4"
                            }`}
                        ></span>
                      </NavLink>
                    ))}
                  </>
                ) : (
                  <>
                    <NavLink
                      to="/login"
                      className={({ isActive }) =>
                        `group relative px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${isActive
                          ? "text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/25"
                          : "text-gray-700 hover:text-blue-600 hover:bg-white/60 hover:shadow-md"
                        }`
                      }
                    >
                      Login
                    </NavLink>
                    <NavLink
                      to="/register"
                      className={({ isActive }) =>
                        `group relative px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${isActive
                          ? "text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/25"
                          : "text-gray-700 hover:text-blue-600 hover:bg-white/60 hover:shadow-md"
                        }`
                      }
                    >
                      Register
                    </NavLink>
                  </>
                )}
              </nav>

              <div className="flex items-center space-x-3">
                {isAuthenticated && (
                  <div className="flex items-center space-x-4 mr-4">
                    <div className="flex items-center space-x-2">
                      <FaUser className="text-gray-600" />
                      <span className="text-sm font-medium text-gray-700">
                        {user?.username || 'User'}
                      </span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="group flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-medium shadow-lg hover:shadow-xl hover:shadow-red-500/25 transform hover:-translate-y-1 transition-all duration-300"
                    >
                      <FaSignOutAlt className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
                
                <a
                  href="https://www.linkedin.com/in/kumar-s-22a43628a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transform hover:-translate-y-1 transition-all duration-300"
                >
                  <FontAwesomeIcon
                    icon={faLinkedin}
                    className="w-5 h-5 group-hover:scale-110 transition-transform duration-300"
                  />
                </a>
                <a
                  href="https://www.github.com/kumar-github1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-full bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-lg hover:shadow-xl hover:shadow-gray-500/25 transform hover:-translate-y-1 transition-all duration-300"
                >
                  <FontAwesomeIcon
                    icon={faGithub}
                    className="w-5 h-5 group-hover:scale-110 transition-transform duration-300"
                  />
                </a>
              </div>
            </div>
          </div>
        </header>

        
        <main className="flex-grow relative">
   
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-xl shadow-black/5 border border-white/20 p-8 md:p-12">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/about" element={<About />} />
              </Routes>
            </div>
          </div>
        </main>

        <footer className="relative bg-gradient-to-r from-gray-900  text-white overflow-hidden">
         
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute top-0 left-1/4 w-96 h-96  rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center space-y-6">
             
              <div className="flex justify-center space-x-6">
                <a
                  href="https://www.linkedin.com/in/kumar-s-22a43628a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:scale-110 hover:shadow-lg"
                >
                  <FontAwesomeIcon
                    icon={faLinkedin}
                    className="w-6 h-6 group-hover:scale-110 transition-transform duration-300"
                  />
                </a>
                <a
                  href="https://www.github.com/kumar-github1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:scale-110 hover:shadow-lg"
                >
                  <FontAwesomeIcon
                    icon={faGithub}
                    className="w-6 h-6 group-hover:scale-110 transition-transform duration-300"
                  />
                </a>
              </div>

              
              <div className="flex justify-center">
                <div className="w-24 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
              </div>

             
              <p className="text-white/90 text-base font-medium">
                © {new Date().getFullYear()}{" "}
                <span className="font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Kumar
                </span>
                . Crafted with passion.
              </p>
            </div>
          </div>
        </footer>
      </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}