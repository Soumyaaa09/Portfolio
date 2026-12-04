import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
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

const ROLES = [
  "Cloud Engineer",
  "Full Stack Developer",
  "Python Backend Builder",
  "IoT & MQTT Tinkerer",
];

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

const FLOATING_BADGES = [
  {
    label: "Python",
    icon: FaPython,
    pos: "-top-4 -left-4",
    bob: [0, -6, 0],
    duration: 4.2,
  },
  {
    label: "AWS Cloud",
    icon: FaAws,
    pos: "-top-4 right-6",
    bob: [0, 6, 0],
    duration: 4.8,
  },
  {
    label: "FastAPI",
    icon: SiFastapi,
    pos: "-bottom-4 -right-3",
    bob: [0, -5, 0],
    duration: 4.5,
  },
];

const BG_NODES = [
  { pos: "top-24 left-[8%]", size: "w-3 h-3", shape: "ring", duration: 6 },
  { pos: "top-32 right-[10%]", size: "text-lg", shape: "plus", duration: 7 },
  { pos: "bottom-28 left-[12%]", size: "text-base", shape: "plus", duration: 5.5 },
  { pos: "bottom-24 right-[14%]", size: "w-3.5 h-3.5", shape: "ring", duration: 6.5 },
  { pos: "top-1/2 left-[4%]", size: "w-2.5 h-2.5", shape: "dot", duration: 5 },
  { pos: "top-[42%] right-[5%]", size: "w-2.5 h-2.5", shape: "dot", duration: 5.8 },
];

function AnimatedNumber({ target, suffix = "+" }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 30;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (frame >= totalFrames) clearInterval(timer);
    }, 28);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {val}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Cursor spotlight across Hero
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28 });
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${smoothX}px ${smoothY}px, currentColor 0%, transparent 75%)`;

  // 3D Tilt on Developer Profile Card
  const cardRotateX = useSpring(0, { stiffness: 220, damping: 24 });
  const cardRotateY = useSpring(0, { stiffness: 220, damping: 24 });

  const handleSectionMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    cardRotateX.set(-py * 10);
    cardRotateY.set(px * 10);
  };

  const handleCardMouseLeave = () => {
    cardRotateX.set(0);
    cardRotateY.set(0);
  };

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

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
      onMouseMove={handleSectionMouseMove}
      className="relative min-h-screen flex items-center bg-primary overflow-hidden"
    >
      {/* Subtle grid background with scroll parallax */}
      <motion.div
        style={{
          y: gridY,
          backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
        className="absolute inset-0 text-text opacity-[0.12]"
      />

      {/* Interactive cursor spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 text-text opacity-[0.2]"
      />

      {/* Subtle ambient monochrome orb */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.04, 0.07, 0.04],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-text blur-3xl"
      />

      {/* Rotating minimal geometric rings in background */}
      <motion.div
        aria-hidden="true"
        style={{ y: gridY }}
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -top-20 -right-20 w-[340px] h-[340px] rounded-full border border-dashed border-text/25"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: gridY }}
        animate={{ rotate: -360 }}
        transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -bottom-24 -left-24 w-[280px] h-[280px] rounded-full border border-text/25"
      />

      {/* Interactive background nodes (hoverable) */}
      {BG_NODES.map((node, i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: node.duration, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.8, rotate: 90, opacity: 1 }}
          className={`hidden md:flex items-center justify-center absolute z-[5] text-text/45 hover:text-text cursor-pointer transition-colors ${node.pos}`}
        >
          {node.shape === "plus" && (
            <span className={`font-light select-none leading-none ${node.size}`}>+</span>
          )}
          {node.shape === "ring" && (
            <span className={`rounded-full border border-current block ${node.size}`} />
          )}
          {node.shape === "dot" && (
            <span className={`rounded-full bg-current block ${node.size}`} />
          )}
        </motion.div>
      ))}

      <div className="section-container relative z-10 w-full pt-24 pb-20 md:pt-28 md:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Copy */}
          <motion.div
            style={{ y: contentY, opacity: contentOpacity }}
            className="lg:col-span-7"
          >
            {/* Availability Pill */}
            <motion.div {...rise(0.1)} className="mb-8">
              <motion.span
                whileHover={{ scale: 1.03 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 rounded-full text-xs font-medium text-text cursor-default"
              >
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Open to internships & entry-level roles
              </motion.span>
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
              className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[0.95] mb-5"
            >
              <span className="inline-block text-text">Soumya</span>
              <br />
              <span className="inline-block text-text">Ranjan Rout</span>
            </motion.h1>

            {/* Animated underline accent */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="h-[2px] w-24 bg-accent origin-left mb-6"
            />

            {/* Animated Role Switcher */}
            <motion.div
              {...rise(0.4)}
              className="h-8 flex items-center text-lg md:text-xl text-text-secondary font-medium mb-4 overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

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
              <motion.a
                href="#projects"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary group"
              >
                View my work{" "}
                <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary"
              >
                Get in touch
              </motion.a>
            </motion.div>

            {/* Socials + Location */}
            <motion.div {...rise(0.7)} className="flex items-center gap-4">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noreferrer"}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-text-secondary hover:text-accent hover:border-accent hover:bg-accent-light transition-colors duration-300"
                  aria-label={label}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
              <span className="text-sm text-text-secondary ml-2">
                📍 Bhubaneswar, IN
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column — Interactive 3D Tilt Profile Card + Floating Hover Badges */}
          <motion.div
            style={{ y: cardY, opacity: contentOpacity }}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Floating Hover Badges (Desktop) */}
            {FLOATING_BADGES.map(({ label, icon: Icon, pos, bob, duration }) => (
              <motion.div
                key={label}
                animate={{ y: bob }}
                transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.12, y: -4 }}
                className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary border border-text/20 shadow-md text-xs font-semibold text-text absolute z-20 cursor-pointer hover:border-accent transition-colors ${pos}`}
              >
                <Icon className="text-xs" />
                <span>{label}</span>
              </motion.div>
            ))}

            <motion.div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                rotateX: cardRotateX,
                rotateY: cardRotateY,
                transformPerspective: 1000,
              }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="card p-6 md:p-7 shadow-lg shadow-black/[0.04] hover:border-text/40 transition-colors"
            >
              {/* Top Meta Bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-text">
                    Developer Profile
                  </span>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary border border-border text-text">
                  BCA &apos;27
                </span>
              </div>

              {/* Focus Metrics with animated count-up */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <motion.div
                  whileHover={{ y: -3, scale: 1.02 }}
                  className="p-3.5 rounded-xl bg-secondary border border-border hover:border-text/30 transition-colors cursor-default"
                >
                  <p className="text-2xl font-bold text-text">
                    <AnimatedNumber target={5} />
                  </p>
                  <p className="text-xs text-text-secondary mt-0.5">
                    Projects Shipped
                  </p>
                </motion.div>
                <motion.div
                  whileHover={{ y: -3, scale: 1.02 }}
                  className="p-3.5 rounded-xl bg-secondary border border-border hover:border-text/30 transition-colors cursor-default"
                >
                  <p className="text-2xl font-bold text-text">
                    <AnimatedNumber target={10} />
                  </p>
                  <p className="text-xs text-text-secondary mt-0.5">
                    Core Technologies
                  </p>
                </motion.div>
              </div>

              {/* Core Stack with staggered pop-in */}
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3">
                  Core Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {CORE_STACK.map(({ name, icon: Icon }, i) => (
                    <motion.span
                      key={name}
                      initial={{ opacity: 0, scale: 0.88 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.45 + i * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{ y: -2, scale: 1.06 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary border border-border hover:border-text/40 text-xs font-medium text-text cursor-default transition-colors"
                    >
                      <Icon className="text-xs" />
                      {name}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Highlighted Project Link */}
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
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
                  <HiArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </motion.a>
            </motion.div>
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
