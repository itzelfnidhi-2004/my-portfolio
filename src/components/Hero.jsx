import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const Hero = () => {
  return (
    <section 
     id = "home"
    className="min-h-screen flex items-center justify-center px-6 pt-32 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-40 left-20 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          <div className="mb-5">
            <span className="px-4 py-2 rounded-full border border-blue-500/40 text-sm text-blue-400">
              Available for Opportunities
            </span>
          </div>

          <p className="text-gray-400 tracking-[6px] mb-5">
            HELLO, I’M
          </p>

          <h1 className="text-6xl md:text-8xl font-bold leading-tight">
            Nidhi{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
              Gupta
            </span>
          </h1>

          <h2 className="text-2xl md:text-4xl font-semibold mt-6 text-gray-200">
            Software Engineer |{" "}
            <span className="text-blue-400">
              Backend & AI Developer
            </span>
          </h2>

          <p className="text-gray-400 mt-8 max-w-xl text-lg leading-8">
            Final-year B.Tech CSE student passionate about
            building scalable backend systems and intelligent
            AI-powered applications.
          </p>

          {/* Buttons */}
          <div className="flex gap-5 mt-10 flex-wrap">

            <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 font-medium hover:scale-105 transition shadow-lg shadow-blue-500/20 flex items-center justify-center min-w-[180px]">
                 View My Work
             </button>

            <button className="px-8 py-4 rounded-2xl border border-white/20 hover:border-blue-500 transition flex items-center shadow-lg shadow-blue-500/20 justify-center min-w-[180px]">
                Get In Touch
             </button>

          </div>

          {/* Social Icons */}
          <div className="flex gap-5 mt-10">

            <a
              href="https://github.com/itzelfnidhi-2004"

              target="_blank"

              className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center text-2xl hover:border-blue-500 hover:text-blue-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/nidhi-gupta111"

              target="_blank"

              className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center text-2xl hover:border-blue-500 hover:text-blue-400 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://leetcode.com/u/nidhi_gupta111"

              target="_blank"

              className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center text-2xl hover:border-blue-500 hover:text-blue-400 transition"
            >
              <SiLeetcode />
            </a>

          </div>

          

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <div className="relative">

            {/* Glow Ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 blur-2xl opacity-40 scale-110"></div>

            {/* Image Border */}
            <div className="w-[380px] h-[380px] rounded-full p-2 bg-gradient-to-r from-blue-500 to-purple-600 relative">

              <img
                src="/profile.png"
                alt="profile"
                className="w-full h-full rounded-full object-cover border-4 border-[#050816]"
              />

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;