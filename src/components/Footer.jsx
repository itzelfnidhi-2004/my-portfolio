import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">

      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-blue-500/10 blur-[150px] rounded-full"></div>

      <div className="w-full flex justify-center">
        <div className="w-full max-w-7xl px-8 py-16">

          {/* Top Section */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

            {/* Left */}
            <div>
              <h2 className="text-3xl font-bold">
                Nidhi{" "}
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Gupta
                </span>
              </h2>

              <p className="text-gray-400 mt-3 max-w-md">
                Backend Engineer & AI Developer passionate about
                building scalable software systems, intelligent
                automation and AI-powered applications.
              </p>
            </div>

            {/* Navigation */}
            <div className="flex flex-wrap justify-center gap-8 text-gray-400">

              <a href="#home" className="hover:text-cyan-400 transition">
                Home
              </a>

              <a href="#about" className="hover:text-cyan-400 transition">
                About
              </a>

              <a href="#skills" className="hover:text-cyan-400 transition">
                Skills
              </a>

              <a href="#projects" className="hover:text-cyan-400 transition">
                Projects
              </a>

              <a href="#contact" className="hover:text-cyan-400 transition">
                Contact
              </a>

            </div>

          </div>

          {/* Divider */}
          <div className="h-px bg-white/10 my-10"></div>

          {/* Bottom */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">

            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2026 Nidhi Gupta. All rights reserved.
            </p>

            {/* Socials */}
            <div className="flex gap-4">

              <a
                href="https://github.com/itzelfnidhi-2004"
                target="_blank"
                rel="noreferrer"
                className="
                  w-12 h-12
                  rounded-xl
                  border border-white/10
                  flex items-center justify-center
                  text-xl
                  hover:border-cyan-400
                  hover:text-cyan-400
                  transition
                "
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/nidhi-gupta111"
                target="_blank"
                rel="noreferrer"
                className="
                  w-12 h-12
                  rounded-xl
                  border border-white/10
                  flex items-center justify-center
                  text-xl
                  hover:border-cyan-400
                  hover:text-cyan-400
                  transition
                "
              >
                <FaLinkedin />
              </a>

              <a
                href="https://leetcode.com/u/nidhi_gupta111"
                target="_blank"
                rel="noreferrer"
                className="
                  w-12 h-12
                  rounded-xl
                  border border-white/10
                  flex items-center justify-center
                  text-xl
                  hover:border-cyan-400
                  hover:text-cyan-400
                  transition
                "
              >
                <SiLeetcode />
              </a>

            </div>

          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;