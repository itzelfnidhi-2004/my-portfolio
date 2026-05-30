import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaDownload,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className=" pt-40 py-32 relative overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[180px] rounded-full"></div>

        <div className="w-full flex justify-center">
    <div className="w-full max-w-7xl px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-24 pl-2"
        >
          <p className="text-cyan-400 tracking-[5px] uppercase text-sm mb-4">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Let's{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl text-lg leading-9">
            Currently seeking Software Engineer, Backend Developer
            and AI-focused opportunities. Feel free to reach out
            for internships, placements, collaborations or
            technical discussions.
          </p>

          <div className="w-24 h-1 bg-cyan-400 rounded-full mt-6"></div>
        </motion.div>

        {/* Main Card */}
        <div className="h-12"></div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="
            bg-white/5
            backdrop-blur-xl
            border border-white/10
            rounded-3xl
            p-8 md:p-12
            mt-4
          "
        >
          <h3 className="text-3xl font-bold mb-4">
            Get In Touch
          </h3>

          <p className="text-gray-400 leading-8 mb-10 max-w-3xl">
            Whether you have an internship opportunity, project
            collaboration, startup role or simply want to discuss
            software engineering, backend development or Generative AI,
            feel free to connect.
          </p>

          {/* Contact Cards */}
          <div className="h-12"></div>
          <div className="grid md:grid-cols-2 gap-6">

            {/* Email */}
            <a
              href="mailto:yourmail@gmail.com"
              className="
                bg-white/5
                border border-white/10
                rounded-2xl
                p-6
                hover:border-cyan-400
                transition-all
                flex items-center gap-5
              "
            >
              <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-xl">
                <FaEnvelope />
              </div>

              <div>
                <p className="text-gray-400 text-sm">
                  Email
                </p>
                <p className="font-medium">
                  nidhi.gupta.ai26@gmail.com
                </p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/nidhi-gupta111"
              target="_blank"
              rel="noreferrer"
              className="
                bg-white/5
                border border-white/10
                rounded-2xl
                p-6
                hover:border-cyan-400
                transition-all
                flex items-center gap-5
              "
            >
              <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-xl">
                <FaLinkedin />
              </div>
              <div>
                <p className="text-gray-400 text-sm">
                  LinkedIn
                </p>
                <p className="font-medium">
                  Connect with me
                </p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/itzelfnidhi-2004"
              target="_blank"
              rel="noreferrer"
              className="
                bg-white/5
                border border-white/10
                rounded-2xl
                p-6
                hover:border-cyan-400
                transition-all
                flex items-center gap-5
              "
            >
              <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-xl">
                <FaGithub />
              </div>

              <div>
                <p className="text-gray-400 text-sm">
                  GitHub
                </p>
                <p className="font-medium">
                  See My Progress
                </p>
              </div>
            </a>

            

            {/* Location */}
            <div
              className="
                bg-white/5
                border border-white/10
                rounded-2xl
                p-6
                flex items-center gap-5
              "
            >
              <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-xl">
                <FaMapMarkerAlt />
              </div>

              <div>
                <p className="text-gray-400 text-sm">
                  Location
                </p>
                <p className="font-medium">
                  Ghaziabad, Uttar Pradesh
                </p>
              </div>
            </div>

          </div>

          {/* Resume Button */}
          <div className="h-12"></div>
          <div className="mt-12">
            <a
              href="https://www.linkedin.com/in/nidhi-gupta111"
              Connect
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
              <FaLinkedin />
                  Let's Connect
            </a>
          </div>
        </motion.div>

      </div>
      </div>
      <div className="h-40"></div>
    </section>
  );
};

export default Contact;