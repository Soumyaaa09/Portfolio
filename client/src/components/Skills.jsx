import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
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
    color: "#ffa21f",
    skills: [
      { name: "AWS Cloud", icon: <FaAws />, level: 65 },
      { name: "Supabase", icon: <SiSupabase />, level: 72 },
      { name: "PostgreSQL", icon: <SiPostgresql />, level: 68 },
      { name: "MySQL", icon: <FaDatabase />, level: 65 },
      { name: "MQTT / IoT", icon: <SiMqtt />, level: 60 },
    ],
  },
  {
    label: "Programming & Scripting",
    color: "#ff6a1f",
    skills: [
      { name: "Python", icon: <FaPython />, level: 85 },
      { name: "Flask", icon: <SiFlask />, level: 75 },
      { name: "FastAPI", icon: <SiFastapi />, level: 72 },
      { name: "JavaScript", icon: <FaJs />, level: 78 },
      { name: "C++", icon: <SiCplusplus />, level: 60 },
    ],
  },
  {
    label: "Web Dev & Tools",
    color: "#f5d78e",
    skills: [
      { name: "React.js", icon: <FaReact />, level: 80 },
      { name: "HTML / CSS", icon: <FaHtml5 />, level: 90 },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 75 },
      { name: "Git & GitHub", icon: <FaGitAlt />, level: 85 },
      { name: "Vercel / Render", icon: <SiVercel />, level: 70 },
    ],
  },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="sec-head">
          <motion.p className="eyebrow" {...fade()}>
            02 — Skills
          </motion.p>
          <motion.h2 className="h2" {...fade(0.08)}>
            Skills &amp; <span className="grad">Technologies</span>
          </motion.h2>
          <motion.p className="sec-desc" {...fade(0.16)}>
            Engineered competencies and production tooling utilized across
            cloud systems, distributed backends, and modern web applications.
          </motion.p>
        </div>

        <div className="sk-grid">
          {categories.map((cat, ci) => (
            <motion.div key={cat.label} {...fade(ci * 0.12)}>
              <Tilt
                tiltMaxAngleX={9}
                tiltMaxAngleY={9}
                scale={1.02}
                transitionSpeed={800}
                glareEnable
                glareMaxOpacity={0.1}
                glareColor={cat.color}
                glarePosition="all"
                glareBorderRadius="22px"
                className="tilt3d"
              >
                <div className="card3d sk-card" style={{ "--cat": cat.color }}>
                  <div className="sk-head z2">
                    <span className="sk-dot" />
                    <span className="sk-label">{cat.label}</span>
                  </div>

                  <div className="sk-list z1">
                    {cat.skills.map((skill, si) => (
                      <div className="sk-row" key={skill.name}>
                        <div className="sk-left">
                          <span className="sk-icon">{skill.icon}</span>
                          <span className="sk-name">{skill.name}</span>
                        </div>
                        <div className="sk-bar">
                          <motion.div
                            className="sk-fill"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1,
                              delay: 0.2 + ci * 0.1 + si * 0.08,
                              ease: "easeOut",
                            }}
                          />
                        </div>
                        <span className="sk-pct">{skill.level}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
