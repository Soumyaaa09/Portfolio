import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaArrowRight,
  FaChevronDown,
  FaAws,
  FaPython,
  FaReact,
} from "react-icons/fa";
import { SiFastapi } from "react-icons/si";
import ThreeDHeroScene from "./ThreeDHeroScene";

const TECH = [
  "AWS",
  "Python",
  "FastAPI",
  "Flask",
  "React",
  "Supabase",
  "PostgreSQL",
  "MQTT",
  "Docker",
  "Tailwind",
  "Git",
];

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero-grid">
        {/* ── Copy ── */}
        <div className="hero-copy">
          <motion.div className="status-pill" {...rise(0.1)}>
            <span className="status-dot" />
            Open to internships &amp; entry-level roles
          </motion.div>

          <motion.p className="hero-hello" {...rise(0.2)}>
            Hello, I'm
          </motion.p>

          <motion.h1 className="hero-name" {...rise(0.3)}>
            <span>Soumya</span>
            <span className="grad">Ranjan Rout</span>
          </motion.h1>

          <motion.div className="hero-role" {...rise(0.4)}>
            <span className="hero-role-prompt">&gt;</span>
            <Typewriter
              words={[
                "Cloud Engineer",
                "Full Stack Developer",
                "Python Backend Builder",
                "IoT & MQTT Tinkerer",
              ]}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={55}
              deleteSpeed={32}
              delaySpeed={1700}
            />
          </motion.div>

          <motion.p className="hero-desc" {...rise(0.5)}>
            BCA student crafting cloud-connected backends, IoT data pipelines
            and polished full-stack web apps with Python, FastAPI and React.
          </motion.p>

          <motion.div className="hero-cta" {...rise(0.6)}>
            <a href="#projects" className="btn btn-primary">
              View my work <FaArrowRight size={13} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </motion.div>

          <motion.div className="hero-socials" {...rise(0.7)}>
            <a
              href="https://github.com/Soumyaaa09"
              target="_blank"
              rel="noreferrer"
              className="social-btn"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/soumyarout048"
              target="_blank"
              rel="noreferrer"
              className="social-btn"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="mailto:rsoumyaranjan214@gmail.com"
              className="social-btn"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
            <span className="hero-loc">Bhubaneswar, IN</span>
          </motion.div>
        </div>

        {/* ── 3D stage ── */}
        <motion.div
          className="hero-stage"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-stage-glow" />
          <ThreeDHeroScene />

          <span className="float-chip chip-1">
            <FaAws /> AWS
          </span>
          <span className="float-chip chip-2">
            <FaPython /> Python
          </span>
          <span className="float-chip chip-3">
            <FaReact /> React
          </span>
          <span className="float-chip chip-4">
            <SiFastapi /> FastAPI
          </span>
        </motion.div>
      </div>

      <a href="#about" className="hero-scroll" aria-label="Scroll to About">
        <span>Scroll</span>
        <FaChevronDown />
      </a>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...TECH, ...TECH, ...TECH, ...TECH].map((t, i) => (
            <span key={`${t}-${i}`} className="marquee-item">
              {t}
              <i />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
