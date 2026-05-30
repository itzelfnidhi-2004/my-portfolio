import { motion } from "framer-motion";

const About = () => {
  return (
    <section 
      id = "about"
    className="py-32  pb-56 px-6 relative">

      {/* Background Glow */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

      {/* Same alignment as Hero */}
      <div className="w-full flex justify-center">
        <div className="w-full max-w-7xl px-8">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <p className="text-cyan-400 tracking-[5px] uppercase text-sm mb-4">
              About Me
            </p>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl">
              Backend Engineer &
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                {" "}AI Developer
              </span>
            </h2>

            <div className="w-24 h-1 bg-cyan-400 rounded-full mt-5"></div>
          </motion.div>

          {/* Content */}
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-start">

            {/* Left Side */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-300 text-lg leading-9">
                Computer Science graduate passionate about
                backend engineering, scalable software systems,
                and AI-powered applications.
              </p>

              <p className="text-gray-400 leading-9 mt-6">
                My primary focus is on Java, Spring Boot,
                REST APIs, MySQL, authentication systems,
                and building efficient backend solutions
                that solve real-world problems.
              </p>

              <p className="text-gray-400 leading-9 mt-6">
                Alongside backend development, I actively work
                on Generative AI, Agentic AI workflows,
                intelligent automation systems, and LLM-based
                applications.
              </p>

              <p className="text-gray-400 leading-9 mt-6">
                Currently seeking Software Engineer,
                Backend Developer, and AI-focused roles
                where I can contribute, learn, and grow
                while building impactful technology.
              </p>
            </motion.div>

            {/* Right Side */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-5"
            >

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:border-blue-500/40 transition">
                <h3 className="text-blue-400 text-xl font-semibold mb-2">
                  Backend Development
                </h3>

                <p className="text-gray-400">
                  Java, Spring Boot, REST APIs, MySQL,
                  Authentication, Database Design and
                  Scalable Backend Architecture.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:border-purple-500/40 transition">
                <h3 className="text-purple-400 text-xl font-semibold mb-2">
                  AI & Generative AI
                </h3>

                <p className="text-gray-400">
                  LLM Applications, Agentic AI Systems,
                  Prompt Engineering, Research
                  Summarization and Intelligent
                  Automation Workflows.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:border-cyan-500/40 transition">
                <h3 className="text-cyan-400 text-xl font-semibold mb-2">
                  Problem Solving
                </h3>

                <p className="text-gray-400">
                  Strong foundation in Data Structures &
                  Algorithms, DBMS, Operating Systems,
                  Computer Networks and Software Engineering.
                </p>
              </div>

            </motion.div>

          </div>

        </div>
        </div>
      <div className="h-40"></div>

    </section>
  );
};

export default About;