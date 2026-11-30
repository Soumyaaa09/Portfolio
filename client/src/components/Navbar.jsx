import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { FaBars, FaTimes, FaSun, FaMoon } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import avatarImg from "../assets/avatar.jpg";

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["hero", ...LINKS.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setOpen(false);
    document.body.style.overflow = "";
    const target = document.getElementById(id);
    if (target) {
      setActive(id);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <>
      {/* Scroll Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-accent z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* Navbar */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-primary/80 backdrop-blur-xl shadow-sm border-b border-border"
            : "bg-transparent"
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="section-container flex items-center justify-between h-16 md:h-18">
          {/* Brand */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "hero")}
            className="flex items-center gap-2.5 group"
            aria-label="Back to top"
          >
            <img
              src={avatarImg}
              alt="Soumya Ranjan Rout"
              className="w-9 h-9 rounded-full object-cover object-top border border-border group-hover:scale-110 transition-transform"
            />
            <span className="text-sm font-semibold tracking-tight text-text hidden sm:inline">
              Soumya<span className="text-text-secondary font-normal">.dev</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  active === item.id
                    ? "text-text font-semibold"
                    : "text-text-secondary hover:text-text"
                }`}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-0 bg-accent-light rounded-lg"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-text hover:bg-secondary transition-colors cursor-pointer"
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              title={dark ? "Light mode" : "Dark mode"}
            >
              {dark ? <FaSun size={14} /> : <FaMoon size={14} />}
            </button>

            <a
              href="https://www.linkedin.com/in/soumyarout048"
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-btn-text bg-accent rounded-full hover:shadow-lg hover:shadow-accent/25 transition-all hover:-translate-y-0.5"
            >
              Let's Connect
              <HiArrowUpRight className="text-xs" />
            </a>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-text-secondary hover:bg-secondary transition-colors"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              {open ? <FaTimes size={18} /> : <FaBars size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed top-16 left-4 right-4 bg-primary rounded-2xl shadow-2xl border border-border z-50 md:hidden p-4"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <nav className="flex flex-col gap-1">
                {LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active === item.id
                        ? "bg-accent-light text-text font-semibold"
                        : "text-text-secondary hover:bg-secondary hover:text-text"
                    }`}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="https://www.linkedin.com/in/soumyarout048"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 flex items-center justify-center gap-2 px-4 py-3 bg-accent text-btn-text rounded-xl text-sm font-medium"
                  onClick={() => setOpen(false)}
                >
                  Let's Connect <HiArrowUpRight />
                </a>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
