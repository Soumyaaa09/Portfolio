import { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { FaPaperPlane, FaBars, FaTimes, FaSun, FaMoon } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContext";

const LINKS = ["about", "skills", "projects", "contact"];
const LINKEDIN = "https://www.linkedin.com/in/soumyarout048";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.3,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in the middle of the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["hero", ...LINKS].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div className="nav-progress" style={{ scaleX: progress }} />

      <motion.header
        className={`nav ${scrolled ? "nav-scrolled" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="nav-inner">
          <a href="#hero" className="nav-brand" aria-label="Back to top">
            <span className="nav-brand-mark">A</span>
            <span className="nav-brand-text">ANONYMS</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {LINKS.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`nav-link ${active === item ? "active" : ""}`}
              >
                {active === item && (
                  <motion.span
                    layoutId="navPill"
                    className="nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="nav-link-label">{item}</span>
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <button
              className="icon-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <FaMoon size={14} /> : <FaSun size={14} />}
            </button>

            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className="nav-cta"
            >
              <span>Let's Connect</span>
              <FaPaperPlane size={11} />
            </a>

            <button
              className="icon-btn nav-burger"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              {open ? <FaTimes size={16} /> : <FaBars size={16} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-mobile"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.22 }}
          >
            {LINKS.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`nav-mobile-link ${active === item ? "active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {item}
              </a>
            ))}
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              onClick={() => setOpen(false)}
            >
              Let's Connect <FaPaperPlane size={12} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
