import { motion } from "framer-motion";
import { FaCloud, FaPython, FaCode, FaUsers, FaGraduationCap } from "react-icons/fa";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
});

const highlights = [
  {
    icon: <FaCloud />,
    title: "Cloud & IoT",
    desc: "Three-tier cloud architecture, MQTT protocols & IoT data pipelines.",
  },
  {
    icon: <FaPython />,
    title: "Python & Scripting",
    desc: "Backend logic, automation, Flask, FastAPI & DevOps workflows.",
  },
  {
    icon: <FaCode />,
    title: "Full Stack Dev",
    desc: "React.js, Supabase, REST APIs & responsive web interfaces.",
  },
  {
    icon: <FaUsers />,
    title: "Team Player",
    desc: "Group projects, systematic debugging & technical communication.",
  },
];

const stats = [
  { value: "5+", label: "Projects Built" },
  { value: "10+", label: "Technologies" },
  { value: "2027", label: "Expected Grad" },
  { value: "100%", label: "Commitment" },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-secondary">
      <div className="section-container">
        {/* Header */}
        <motion.div {...fade()} className="mb-16">
          <span className="section-label">About</span>
          <h2 className="section-title">
            A bit about <span className="text-text">me</span>
          </h2>
        </motion.div>

        {/* Two Column */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left — Bio */}
          <motion.div {...fade(0.1)}>
            <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-6">
              I'm a passionate BCA student at{" "}
              <strong className="text-text font-semibold">
                Centurion University of Technology and Management
              </strong>
              , with hands-on experience building backend systems,
              cloud-connected IoT applications, and automated data pipelines
              using Python.
            </p>
            <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-10">
              I'm seeking an entry-level{" "}
              <strong className="text-text font-semibold">
                Cloud Engineer / Full Stack Developer
              </strong>{" "}
              role to apply my scripting, systems, and problem-solving skills
              toward building scalable, secure infrastructure.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3 }}
                  className="text-center p-4 rounded-xl bg-primary border border-border"
                >
                  <span className="block text-2xl font-bold text-text">{s.value}</span>
                  <span className="text-xs text-text-secondary mt-1">{s.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Education */}
            <motion.div {...fade(0.35)} className="mt-10">
              <div className="flex items-center gap-2 mb-4">
                <FaGraduationCap className="text-accent" size={18} />
                <h3 className="text-sm font-semibold text-text uppercase tracking-wider">
                  Education
                </h3>
              </div>
              <div className="space-y-4 ml-1">
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="relative pl-6 border-l-2 border-accent/20"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 300, delay: 0.45 }}
                    className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full bg-accent"
                  />
                  <p className="text-sm font-semibold text-text">
                    BCA — Centurion University
                  </p>
                  <p className="text-xs text-text-secondary">2024 – May 2027</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="relative pl-6 border-l-2 border-border"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 300, delay: 0.55 }}
                    className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full bg-border"
                  />
                  <p className="text-sm font-semibold text-text">
                    12th — K.V Danapur Cantt, Bihar
                  </p>
                  <p className="text-xs text-text-secondary">May 2022</p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Highlight Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: 0.12 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="card card-hover p-6 group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent-light text-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {h.icon}
                </div>
                <h3 className="text-sm font-semibold text-text mb-2">{h.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {h.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Currently Learning */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-12 inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-accent-light border border-accent/10 text-sm text-text"
        >
          <span className="text-base">🚀</span>
          Currently learning:{" "}
          <strong>AWS Cloud, Docker & Infrastructure-as-Code</strong>
        </motion.div>
      </div>
    </section>
  );
}
