import { FaDownload } from "react-icons/fa";
const Navbar = () => {
  return (
    <nav className="w-full fixed top-0 z-50 backdrop-blur-md bg-[#050816]/70 border-b border-white/10">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-10 py-4 flex items-center justify-between translate-x-28">

        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-xl font-bold">
            NG
          </div>

          <div>
            <h1 className="text-lg font-semibold">
              Nidhi Gupta
            </h1>

            <p className="text-xs text-gray-400">
              Software Engineer
            </p>
          </div>
        </div>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-10 text-gray-300">

          <li>
            <a
              href="#home"
              className="hover:text-blue-400 hover:-translate-y-1 transition inline-block"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="hover:text-blue-400 hover:-translate-y-1 transition inline-block"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="hover:text-blue-400 hover:-translate-y-1 transition inline-block"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="hover:text-blue-400 hover:-translate-y-1 transition inline-block"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-blue-400 hover:-translate-y-1 transition inline-block"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Resume Button */}
            <a
              href="/resume.pdf"
              download
              className="
                inline-flex
                items-center
                gap-3
                px-8
                py-4
                rounded-2xl
                bg-gradient-to-r
                from-blue-500
                to-purple-600
                font-medium
                hover:scale-105
                transition
                shadow-lg shadow-blue-500/20 flex items-center justify-center min-w-[180px]"
              
            >
              <FaDownload />
              Download Resume
            </a>

      </div>
    </nav>
  );
};

export default Navbar;