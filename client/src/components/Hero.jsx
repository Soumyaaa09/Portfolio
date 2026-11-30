import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaArrowRight,
  FaCloud,
  FaPython,
  FaReact,
  FaAws,
} from "react-icons/fa";
import { SiFastapi, SiSupabase, SiPostgresql, SiDocker } from "react-icons/si";
import { HiChevronDown, HiArrowUpRight } from "react-icons/hi2";

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

const SOCIALS = [
  {
    icon: FaGithub,
    href: "https://github.com/Soumyaaa09",
    label: "GitHub",
  },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/soumyarout048",
    label: "LinkedIn",
  },
  {
    icon: FaEnvelope,
    href: "mailto:rsoumyaranjan214@gmail.com",
    label: "Email",
  },
];

const CORE_STACK = [
  { name: "Python", icon: FaPython },
  { name: "FastAPI", icon: SiFastapi },
  { name: "React", icon: FaReact },
  { name: "AWS", icon: FaAws },
  { name: "Supabase", icon: SiSupabase },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Docker", icon: SiDocker },
  { name: "Cloud / IoT", icon: FaCloud },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center bg-primary overflow-hidden"
    >
      {/* Subtle grid background with scroll parallax */}
      <motion.div
        style={{
          y: gridY,
          backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
        className="absolute inset-0 text-text opacity-[0.04]"
      />

      <div className="section-container relative z-10 w-full pt-24 pb-20 md:pt-28 md:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Copy */}
          <motion.div
            style={{ y: contentY, opacity: contentOpacity }}
            className="lg:col-span-7"
          >
            {/* Availability Pill */}
            <motion.div {...rise(0.1)} className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 rounded-full text-xs font-medium text-text">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Open to internships & entry-level roles
              </span>
            </motion.div>

            {/* Heading */}
            <motion.p
              {...rise(0.2)}
              className="text-text-secondary text-base md:text-lg mb-2"
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              {...rise(0.3)}
              className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[0.95] mb-6"
            >
              <span className="text-text">Soumya</span>
              <br />
              <span className="text-text">Ranjan Rout</span>
            </motion.h1>

            {/* Roles */}
            <motion.p
              {...rise(0.4)}
              className="text-lg md:text-xl text-text-secondary font-medium mb-4"
            >
              Cloud Engineer · Full Stack Developer · Python Backend Builder
            </motion.p>

            {/* Description */}
            <motion.p
              {...rise(0.5)}
              className="text-text-secondary text-base md:text-lg max-w-xl leading-relaxed mb-10"
            >
              BCA student crafting cloud-connected backends, IoT data pipelines,
              and polished full-stack web apps with Python, FastAPI, and React.
            </motion.p>

            {/* CTAs */}
            <motion.div {...rise(0.6)} className="flex flex-wrap gap-4 mb-12">
              <a href="#projects" className="btn-primary">
                View my work <FaArrowRight className="text-xs" />
              </a>
              <a href="#contact" className="btn-secondary">
                Get in touch
              </a>
            </motion.div>

            {/* Socials + Location */}
            <motion.div {...rise(0.7)} className="flex items-center gap-4">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noreferrer"}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-text-secondary hover:text-accent hover:border-accent hover:bg-accent-light transition-all duration-300"
                  aria-label={label}
                >
                  <Icon size={16} />
                </a>
              ))}
              <span className="text-sm text-text-secondary ml-2">
                📍 Bhubaneswar, IN
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column — Minimal Developer Snapshot Card */}
          <motion.div
            style={{ y: cardY, opacity: contentOpacity }}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="card p-6 md:p-7 shadow-lg shadow-black/[0.03]">
              {/* Top Meta Bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-text">
                    Developer Profile
                  </span>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary border border-border text-text">
                  BCA &apos;27
                </span>
              </div>

              {/* Focus Metrics */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 rounded-xl bg-secondary border border-border">
                  <p className="text-2xl font-bold text-text">5+</p>
                  <p className="text-xs text-text-secondary mt-0.5">
                    Projects Shipped
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-secondary border border-border">
                  <p className="text-2xl font-bold text-text">10+</p>
                  <p className="text-xs text-text-secondary mt-0.5">
                    Core Technologies
                  </p>
                </div>
              </div>

              {/* Core Stack */}
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3">
                  Core Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {CORE_STACK.map(({ name, icon: Icon }) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary border border-border text-xs font-medium text-text"
                    >
                      <Icon className="text-xs" />
                      {name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlighted Project Link */}
              <a
                href="#projects"
                className="flex items-center justify-between p-3.5 rounded-xl bg-secondary border border-border hover:border-accent transition-colors group"
              >
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-text-secondary">
                    Featured Build
                  </p>
                  <p className="text-sm font-semibold text-text mt-0.5">
                    NextStep AI — Career Platform
                  </p>
                </div>
                <span className="w-8 h-8 rounded-full bg-accent text-btn-text flex items-center justify-center group-hover:scale-105 transition-transform">
                  <HiArrowUpRight size={14} />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        style={{ opacity: scrollCueOpacity }}
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-text hover:text-accent transition-colors"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="text-xs font-medium tracking-wider uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <HiChevronDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  );
}
