import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    category: "FULL STACK",
    title: "TaskSphere",
    description:
      "Enterprise-style task management backend supporting team collaboration, role-based access control, secure authentication, project tracking and RESTful service architecture.",

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Tailwind",
    ],

    github: "https://github.com/itzelfnidhi-2004/Tasksphere",
    demo: "https://tasksphere-two.vercel.app",

    gradient: "from-cyan-500 to-blue-500",
  },

  {
    category: "MACHINE LEARNING",
    title: "Wallet Risk Scoring System",

    description:
      "Analyzed DeFi wallet transaction behavior and engineered features to generate wallet credit scores using machine learning based risk assessment techniques.",

    tech: [
      "Python",
      "Pandas",
      "ML",
      "Feature Engineering",
      "Web3",
      "Analytics",
    ],

    github:
      "https://github.com/itzelfnidhi-2004/wallet-risk-scoring",

    demo: "#",

    gradient: "from-purple-500 to-pink-500",
  },

  {
    category: "AGENTIC AI",

    title: "Automated Book Publication Workflow",

    description:
      "Agentic AI system designed to automate content generation, review workflows, formatting pipelines and publication processes.",

    tech: [
      "Agentic AI",
      "LLMs",
      "Automation",
      "LangGraph",
      "Workflows",
    ],

    github: "#",
    demo: "#",

    gradient: "from-emerald-500 to-green-500",
  },

  {
    category: "GEN AI",

    title: "Smart Research Summarizer",

    description:
      "AI-powered assistant that summarizes research papers, extracts insights and helps users understand large technical documents efficiently.",

    tech: [
      "Python",
      "OpenAI",
      "RAG",
      "LangChain",
      "NLP",
    ],

    github: "#",
    demo: "#",

    gradient: "from-sky-500 to-blue-500",
  },

  {
    category: "GEN AI",

    title: "AI Resume & Cover Letter Optimizer",

    description:
      "Generative AI application that improves resumes, generates ATS-optimized content and creates personalized cover letters.",

    tech: [
      "OpenAI",
      "Prompt Engineering",
      "ATS",
      "React",
    ],

    github: "#",
    demo: "#",

    gradient: "from-orange-500 to-red-500",
  },

  {
    category: "BACKEND",

    title: "Team Task Manager",

    description:
      "Backend-focused project for managing teams, tasks and project workflows with authentication, authorization and REST APIs.",

    tech: [
      "Java",
      "Spring Boot",
      "MySQL",
      "JWT",
      "REST API",
    ],

    github: "#",
    demo: "#",

    gradient: "from-indigo-500 to-purple-500",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-32 relative overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-500/10 blur-[160px] rounded-full"></div>

      <div className="w-full flex justify-center">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <p className="text-cyan-400 tracking-[5px] uppercase text-sm mb-4">
            Projects
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl">
            Selected Projects &{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Case Studies
            </span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl text-lg leading-9">
            A collection of software engineering, backend,
            machine learning and AI projects showcasing
            problem solving, system design and development
            skills.
          </p>

          <div className="w-24 h-1 bg-cyan-400 rounded-full mt-6"></div>
        </motion.div>

        {/* Cards */}
        <div className="h-12"></div>
        <div className="grid lg:grid-cols-2 gap-10 ">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="
                bg-white/5
                backdrop-blur-xl
                border border-white/10
                rounded-3xl
                p-8
                min-h-[420px]
                flex 
                flex-col
                justify-between   
              "
            >
              {/* Top Line */}
              <div
                className={`h-1 w-full rounded-full bg-gradient-to-r ${project.gradient} mb-6`}
              />

              {/* Category */}
              <p className="text-cyan-400 text-sm tracking-[5px] uppercase mb-3">
                {project.category}
              </p>

              {/* Title */}
              <h3 className="text-3xl font-bold mb-5">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-8 mt-6 mb-8">
                {project.description}
              </p>

              {/* Tech */}
              <div className="flex flex-wrap gap-2 mt-4 mb-6">
                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="
                      px-3 py-1
                      rounded-full
                      bg-white/10
                      border border-white/10
                      text-sm
                    "
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="pt-6 mt-2 border-t border-white/10 flex gap-4">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex-1
                    py-3
                    rounded-xl
                    border border-white/10
                    hover:border-cyan-400
                    transition
                    flex items-center justify-center gap-2
                  "
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex-1
                    py-3
                    rounded-xl
                    bg-gradient-to-r
                    from-blue-500
                    to-purple-600
                    flex items-center justify-center gap-2
                  "
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>

              </div>
            </motion.div>
          ))}

        </div>
      
      </div>
      </div>
      <div className="h-40"></div>
    </section>
  );
};

export default Projects;