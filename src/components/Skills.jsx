import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Backend Development",
    description:
      "Building scalable backend systems, APIs and database-driven applications.",
    color: "emerald",
    skills: [
      { name: "Java", level: 95 },
      { name: "Spring Boot", level: 92 },
      { name: "REST APIs", level: 94 },
      { name: "MySQL", level: 90 },
      { name: "JWT", level: 87 },
      { name: "JDBC", level: 85 },
    ],
  },

  {
    title: "AI & Generative AI",
    description:
      "LLM applications, Agentic AI workflows and intelligent automation systems.",
    color: "purple",
    skills: [
      { name: "Python", level: 92 },
      { name: "LangChain", level: 90 },
      { name: "OpenAI APIs", level: 88 },
      { name: "RAG", level: 87 },
      { name: "Agentic AI", level: 85 },
      { name: "Prompt Engineering", level: 90 },
    ],
  },

  {
    title: "Frontend Development",
    description:
      "Creating responsive and modern user interfaces using frontend technologies.",
    color: "orange",
    skills: [
      { name: "React", level: 85 },
      { name: "JavaScript", level: 88 },
      { name: "HTML5", level: 90 },
      { name: "CSS3", level: 85 },
      { name: "Tailwind CSS", level: 87 },
    ],
  },

  {
    title: "Tools & Platforms",
    description:
      "Tools and platforms used for development, collaboration and deployment.",
    color: "blue",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 92 },
      { name: "Docker", level: 80 },
      { name: "Postman", level: 88 },
      { name: "VS Code", level: 95 },
      { name: "IntelliJ IDEA", level: 90 },
    ],
  },

  {
    title: "CS Fundamentals",
    description:
      "Strong computer science foundations for problem solving and system design.",
    color: "pink",
    skills: [
      { name: "DSA", level: 90 },
      { name: "DBMS", level: 88 },
      { name: "Operating Systems", level: 85 },
      { name: "Computer Networks", level: 85 },
      { name: "OOPs", level: 92 },
      { name: "System Design", level: 80 },
    ],
  },
];

const colorClasses = {
  emerald: {
    title: "text-emerald-400",
    border: "border-emerald-500/20",
    progress: "bg-emerald-400",
  },
  purple: {
    title: "text-purple-400",
    border: "border-purple-500/20",
    progress: "bg-purple-400",
  },
  orange: {
    title: "text-orange-400",
    border: "border-orange-500/20",
    progress: "bg-orange-400",
  },
  blue: {
    title: "text-blue-400",
    border: "border-blue-500/20",
    progress: "bg-blue-400",
  },
  pink: {
    title: "text-pink-400",
    border: "border-pink-500/20",
    progress: "bg-pink-400",
  },
};

const Skills = () => {
  return (
    <section id="skills" className="relative py-32 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[180px] rounded-full" />

      {/* Same alignment as About */}
      <div className="w-full flex justify-center">
        <div className="w-full max-w-7xl px-8">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mb-32"
          >
            <p className="text-cyan-400 tracking-[5px] uppercase text-sm mb-4">
              Skills
            </p>

            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              My Technical{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Expertise
              </span>
            </h2>

            <p className="text-gray-400 mt-6 max-w-3xl text-lg leading-8">
              Technologies, frameworks, tools and concepts I use to build
              scalable backend systems, AI-powered applications and modern
              software solutions.
            </p>

            <div className="w-24 h-1 bg-cyan-400 rounded-full mt-6"></div>
          </motion.div>

          {/* Sections */}
          <div className="h-12"></div>
          <div className="flex flex-col gap-20 ">

            {skillCategories.map((category, index) => {
              const styles = colorClasses[category.color];

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`
                    bg-white/[0.04]
                    backdrop-blur-xl
                    border
                    ${styles.border}
                    rounded-[32px]
                    p-12
                  `}
                >
                  {/* Header */}
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h3
                        className={`text-3xl font-bold mb-3 ${styles.title}`}
                      >
                        {category.title}
                      </h3>

                      <p className="text-gray-400 text-lg">
                        {category.description}
                      </p>
                    </div>

                    <div className="px-4 py-2 rounded-xl bg-white/10 text-white text-sm">
                      {category.skills.length} Skills
                    </div>
                  </div>

                  <div className="border-t border-white/10 mb-8"></div>

                  {/* Skill Cards */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {category.skills.map((skill, i) => (
                      <div
                        key={i}
                        className="
                          bg-[#0B1225]
                          border
                          border-white/5
                          rounded-2xl
                          p-5
                        "
                      >
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="text-white text-lg font-semibold">
                            {skill.name}
                          </h4>

                          <span className="text-sm text-gray-400">
                            {skill.level}%
                          </span>
                        </div>

                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${styles.progress}`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}

                  </div>
                </motion.div>
              );
            })}

          </div>
        </div>
      </div>
      <div className="h-40"></div>
    </section>
  );
};

export default Skills;