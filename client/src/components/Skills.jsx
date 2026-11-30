import { motion } from "framer-motion";
import {
  FaHtml5,
  FaJs,
  FaReact,
  FaPython,
  FaGitAlt,
  FaAws,
  FaDatabase,
} from "react-icons/fa";
import {
  SiFlask,
  SiFastapi,
  SiSupabase,
  SiPostgresql,
  SiTailwindcss,
  SiMqtt,
  SiVercel,
  SiCplusplus,
} from "react-icons/si";

const categories = [
  {
    label: "Cloud & Infrastructure",
    skills: [
      { name: "AWS Cloud", icon: <FaAws /> },
      { name: "Supabase", icon: <SiSupabase /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "MySQL", icon: <FaDatabase /> },
      { name: "MQTT / IoT", icon: <SiMqtt /> },
    ],
  },
  {
    label: "Programming & Scripting",
    skills: [
      { name: "Python", icon: <FaPython /> },
      { name: "Flask", icon: <SiFlask /> },
      { name: "FastAPI", icon: <SiFastapi /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "C++", icon: <SiCplusplus /> },
    ],
  },
  {
    label: "Web Dev & Tools",
    skills: [
      { name: "React.js", icon: <FaReact /> },
      { name: "HTML / CSS", icon: <FaHtml5 /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Git & GitHub", icon: <FaGitAlt /> },
      { name: "Vercel / Render", icon: <SiVercel /> },
    ],
  },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-secondary">
      <div className="section-container">
        {/* Header */}
        <motion.div {...fade()} className="mb-16">
          <span className="section-label">Skills</span>
          <h2 className="section-title">
            Skills & <span className="text-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Technologies and tools I use to build cloud systems, backends, and
            modern web applications.
          </p>
        </motion.div>

        {/* Category Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: ci * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="card card-hover p-6"
            >
              <h3 className="text-sm font-semibold text-text mb-6 pb-3 border-b border-border">
                {cat.label}
              </h3>
              <div className="space-y-3">
                {cat.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.4,
                      delay: 0.15 + ci * 0.1 + si * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-secondary transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-accent-light text-accent flex items-center justify-center text-sm flex-shrink-0 group-hover:scale-110 transition-transform">
                      {skill.icon}
                    </div>
                    <span className="text-sm font-medium text-text">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
