import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { FaRocket, FaCode, FaCloud, FaPython, FaUsers } from "react-icons/fa";

const stats = [
  { value: "5+", label: "Projects Built" },
  { value: "10+", label: "Technologies" },
  { value: "2027", label: "Expected Grad" },
  { value: "100%", label: "Commitment" },
];

const highlights = [
  {
    icon: <FaCloud />,
    color: "#ffa21f",
    title: "Cloud & IoT",
    desc: "Three-tier cloud architecture, MQTT protocols & IoT data pipelines.",
  },
  {
    icon: <FaPython />,
    color: "#ff6a1f",
    title: "Python & Scripting",
    desc: "Backend logic, automation, Flask, FastAPI & DevOps workflows.",
  },
  {
    icon: <FaCode />,
    color: "#f5d78e",
    title: "Full Stack Dev",
    desc: "React.js, Supabase, REST APIs & responsive web interfaces.",
  },
  {
    icon: <FaUsers />,
    color: "#34d399",
    title: "Team Player",
    desc: "Group projects, systematic debugging & technical communication.",
  },
];

const fade = (delay = 0, x = 0) => ({
  initial: { opacity: 0, y: 28, x },
  whileInView: { opacity: 1, y: 0, x: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <motion.div className="sec-head" {...fade()}>
          <p className="eyebrow">01 — About</p>
          <h2 className="h2">
            About <span className="grad">Me</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          {/* LEFT */}
          <motion.div className="about-left" {...fade(0.1, -30)}>
            <p className="about-bio">
              I'm a passionate BCA student at{" "}
              <strong>Centurion University of Technology and Management</strong>
              , with hands-on experience building backend systems,
              cloud-connected IoT applications, and automated data pipelines
              using Python.
            </p>
            <p className="about-bio">
              I'm seeking an entry-level{" "}
              <strong>Cloud Engineer / Full Stack Developer</strong> role to
              apply my scripting, systems, and problem-solving skills toward
              building scalable, secure cyber infrastructure.
            </p>

            <div className="stat-grid">
              {stats.map((s, i) => (
                <motion.div key={s.label} {...fade(0.2 + i * 0.07)}>
                  <Tilt
                    tiltMaxAngleX={18}
                    tiltMaxAngleY={18}
                    scale={1.06}
                    transitionSpeed={700}
                    glareEnable={false}
                    className="tilt3d"
                  >
                    <div className="card3d stat">
                      <span className="stat-val z2">{s.value}</span>
                      <span className="stat-label z1">{s.label}</span>
                    </div>
                  </Tilt>
                </motion.div>
              ))}
            </div>

            <div className="timeline">
              <p className="mini-label">Education</p>
              <div className="tl-item">
                <span className="tl-dot" />
                <div>
                  <p className="tl-title">BCA — Centurion University</p>
                  <p className="tl-sub">2024 – May 2027</p>
                </div>
              </div>
              <div className="tl-item">
                <span className="tl-dot tl-dot-2" />
                <div>
                  <p className="tl-title">12th — K.V Danapur Cantt, Bihar</p>
                  <p className="tl-sub">May 2022</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div className="about-right" {...fade(0.2, 30)}>
            <div className="hl-grid">
              {highlights.map((h, i) => (
                <motion.div key={h.title} {...fade(0.25 + i * 0.1)}>
                  <Tilt
                    tiltMaxAngleX={14}
                    tiltMaxAngleY={14}
                    scale={1.04}
                    transitionSpeed={800}
                    glareEnable
                    glareMaxOpacity={0.14}
                    glareColor={h.color}
                    glarePosition="all"
                    glareBorderRadius="22px"
                    className="tilt3d"
                  >
                    <div className="card3d hl-card" style={{ "--hc": h.color }}>
                      <div className="hl-icon z3">{h.icon}</div>
                      <p className="hl-title z2">{h.title}</p>
                      <p className="hl-desc z1">{h.desc}</p>
                    </div>
                  </Tilt>
                </motion.div>
              ))}
            </div>

            <motion.div className="learning" {...fade(0.6)}>
              <FaRocket className="learning-icon" />
              <span>
                Currently learning:{" "}
                <strong>AWS Cloud, Docker &amp; Infrastructure-as-Code</strong>
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
