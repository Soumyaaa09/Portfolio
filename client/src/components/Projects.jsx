import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaStar,
  FaCodeBranch,
  FaTimes,
  FaArrowRight,
  FaFolder,
} from "react-icons/fa";

import project1 from "../assets/project1.png";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";
import nextstepAiImg from "../assets/nextstep_ai.png";
import blogPlatformImg from "../assets/blog_platform.png";
import ecommerceImg from "../assets/ecommerce_platform.png";
import taskManagementImg from "../assets/task_management.png";
import portfolioWebsiteImg from "../assets/portfolio_website.png";

const projectImages = {
  "project1.png": project1,
  "project2.jpg": project2,
  "project3.jpg": project3,
  "nextstep_ai.png": nextstepAiImg,
  "blog_platform.png": blogPlatformImg,
  "ecommerce_platform.png": ecommerceImg,
  "task_management.png": taskManagementImg,
  "portfolio_website.png": portfolioWebsiteImg,
};

const fallbackProjects = [
  {
    _id: "1",
    title: "NextStep AI",
    description:
      "AI-powered career development platform that analyzes resumes, evaluates ATS compatibility, and identifies skill gaps using Gemini AI. Features personalized learning roadmaps, career recommendations, and AI-powered mock interviews.",
    tech: "React.js • FastAPI • Python • Supabase • Gemini AI • Tailwind CSS",
    image: "nextstep_ai.png",
    github: "https://github.com/Soumyaaa09/nextstep.ai",
    live: "https://nextstep-ai-demo.vercel.app",
    featured: true,
    stars: 12,
    forks: 3,
    tag: "AI / ML",
  },
  {
    _id: "2",
    title: "House Price Predictor",
    description:
      "Machine learning project for predicting property prices based on various property attributes and historical transaction datasets using trained regression models.",
    tech: "Python • Machine Learning • Scikit-Learn • Pandas • Flask",
    image: "project2.jpg",
    github: "https://github.com/Soumyaaa09/House-price-predictor",
    live: "",
    featured: false,
    stars: 14,
    forks: 4,
    tag: "AI / ML",
  },
  {
    _id: "3",
    title: "Vehicle Renting Portal",
    description:
      "Web-based vehicle rental system with separate user and admin modules. Includes comprehensive booking workflow with administrator approval logic and responsive UI.",
    tech: "Flask • Python • HTML • CSS • MySQL • Supabase • AWS",
    image: "project3.jpg",
    github: "https://github.com/Soumyaaa09/renting-portal",
    live: "",
    featured: false,
    stars: 8,
    forks: 2,
    tag: "Cloud",
  },
  {
    _id: "6",
    title: "Task Management Suite",
    description:
      "Collaborative productivity and workflow tracking suite with Kanban boards, real-time status updates, priority tagging, and team assignment capabilities.",
    tech: "React.js • Node.js • Express • Socket.io • MongoDB",
    image: "task_management.png",
    github: "https://github.com/Soumyaaa09/Task-management",
    live: "",
    featured: false,
    stars: 7,
    forks: 1,
    tag: "Full Stack",
  },
  {
    _id: "7",
    title: "Portfolio Website",
    description:
      "Modern responsive developer portfolio with 3D WebGL animations, interactive category filtering, glassmorphic UI, smooth transitions, and Supabase PostgreSQL backend.",
    tech: "React.js • Node.js • Supabase • Framer Motion • Vite",
    image: "portfolio_website.png",
    github: "https://github.com/Soumyaaa09/Portfolio",
    live: "https://portfolio-nu-mocha-89.vercel.app",
    featured: false,
    stars: 10,
    forks: 2,
    tag: "Frontend",
  },
];

/* One accent per category. Everything else (bg / border) is derived in CSS. */
const tagColors = {
  "Full Stack": "#ffa21f",
  Cloud: "#34d399",
  Frontend: "#ff6a1f",
  "AI / ML": "#f5d78e",
  Personal: "#fb7185",
};
const tagColor = (tag) => tagColors[tag] || tagColors.Personal;

/* ── Data helpers (unchanged logic) ── */
const normalizeProjects = (list) => {
  if (!Array.isArray(list)) return fallbackProjects;
  return list.map((p, index) => {
    let tag = p.tag;
    if (!tag) {
      const lowerTech = (p.tech || "").toLowerCase();
      const lowerTitle = (p.title || "").toLowerCase();
      if (
        lowerTitle.includes("price") ||
        lowerTech.includes("machine learning") ||
        lowerTech.includes("ai") ||
        lowerTitle.includes("ai")
      ) {
        tag = "AI / ML";
      } else if (
        lowerTech.includes("aws") ||
        lowerTech.includes("cloud") ||
        lowerTech.includes("docker") ||
        lowerTitle.includes("rent")
      ) {
        tag = "Cloud";
      } else if (
        lowerTech.includes("react") &&
        (lowerTech.includes("node") ||
          lowerTech.includes("fastapi") ||
          lowerTech.includes("flask") ||
          lowerTech.includes("express") ||
          lowerTech.includes("mongodb") ||
          lowerTech.includes("sql"))
      ) {
        tag = "Full Stack";
      } else {
        tag = "Frontend";
      }
    }

    let image = p.image;
    const lowerTitle = (p.title || "").toLowerCase();
    if (lowerTitle.includes("nextstep")) image = "nextstep_ai.png";
    else if (
      lowerTitle.includes("price") ||
      lowerTitle.includes("house") ||
      lowerTitle.includes("estate")
    )
      image = "project2.jpg";
    else if (
      lowerTitle.includes("rent") ||
      lowerTitle.includes("vehicle") ||
      lowerTitle.includes("drive")
    )
      image = "project3.jpg";
    else if (lowerTitle.includes("blog")) image = "blog_platform.png";
    else if (
      lowerTitle.includes("commerce") ||
      lowerTitle.includes("shop") ||
      lowerTitle.includes("nexus")
    )
      image = "ecommerce_platform.png";
    else if (
      lowerTitle.includes("task") ||
      lowerTitle.includes("manage") ||
      lowerTitle.includes("flow")
    )
      image = "task_management.png";
    else if (lowerTitle.includes("portfolio")) image = "portfolio_website.png";
    else if (!image) image = "project2.jpg";

    return {
      ...p,
      tag,
      stars: p.stars !== undefined ? p.stars : index === 0 ? 12 : 8,
      forks: p.forks !== undefined ? p.forks : index === 0 ? 3 : 1,
      image,
      featured: p.featured !== undefined ? p.featured : index === 0,
    };
  });
};

const mergeWithFallback = (apiList) => {
  if (!Array.isArray(apiList) || apiList.length === 0) {
    return normalizeProjects(fallbackProjects);
  }
  const filteredApi = apiList.filter((p) => {
    const lower = (p.title || "").toLowerCase();
    return (
      !lower.includes("blog platform") &&
      !lower.includes("e-commerce") &&
      !lower.includes("ecommerce")
    );
  });
  const normalizedApi = normalizeProjects(filteredApi);
  const apiTitles = new Set(
    normalizedApi.map((p) => (p.title || "").toLowerCase().trim())
  );
  const apiLinks = new Set(
    normalizedApi.map((p) => (p.github || "").toLowerCase().trim())
  );

  const extraFromFallback = fallbackProjects.filter((fb) => {
    const fbTitle = (fb.title || "").toLowerCase().trim();
    const fbLink = (fb.github || "").toLowerCase().trim();
    return !apiTitles.has(fbTitle) && !apiLinks.has(fbLink);
  });

  return normalizeProjects([...normalizedApi, ...extraFromFallback]);
};

/* ── Animated counter hook ── */
function useCounter(target, duration = 1200) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.max(1, Math.ceil(target / (duration / 16)));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

function StatPill({ icon: Icon, value, size = 12 }) {
  const animatedValue = useCounter(value);
  return (
    <span className="pj-meta-item">
      <Icon size={size} /> {animatedValue}
    </span>
  );
}

const TechChips = ({ tech }) => (
  <div className="pj-tech-wrap">
    {(tech || "")
      .split("•")
      .filter((t) => t.trim())
      .map((t) => (
        <span className="pj-tech-chip" key={t}>
          {t.trim()}
        </span>
      ))}
  </div>
);

/* ── Project Detail Modal ── */
function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="pj-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.div
        className="pj-modal"
        style={{ "--tc": tagColor(project.tag), transformPerspective: 1400 }}
        initial={{ opacity: 0, scale: 0.92, y: 50, rotateX: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 50, rotateX: 10 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        <button
          className="pj-modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <FaTimes size={16} />
        </button>

        <div className="pj-modal-img">
          <img
            src={projectImages[project.image] || projectImages["project2.jpg"]}
            alt={project.title}
          />
          <div className="pj-img-fade" />
          {project.tag && <span className="pj-badge">{project.tag}</span>}
        </div>

        <div className="pj-modal-body">
          <h3 className="pj-modal-title">{project.title}</h3>
          <p className="pj-modal-desc">{project.description}</p>
          <TechChips tech={project.tech} />

          <div className="pj-modal-stats">
            <span className="pj-meta-item">
              <FaStar size={13} /> {project.stars || 0} stars
            </span>
            <span className="pj-meta-item">
              <FaCodeBranch size={13} /> {project.forks || 0} forks
            </span>
          </div>

          <div className="pj-actions">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <FaGithub size={16} /> View on GitHub
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <FaExternalLinkAlt size={13} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Main Projects Component ── */
function Projects() {
  const [projects, setProjects] = useState(() =>
    normalizeProjects(fallbackProjects)
  );
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      const isLocal = typeof window !== "undefined" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
      const prodApi = "https://portfolio-kymh.onrender.com/api/projects";
      const localApi = "http://localhost:5000/api/projects";
      const endpoints = isLocal ? [localApi, prodApi] : [prodApi];

      for (const url of endpoints) {
        try {
          const res = await axios.get(url, { timeout: 4000 });
          if (Array.isArray(res.data) && res.data.length > 0) {
            setProjects(mergeWithFallback(res.data));
            return;
          } else if (Array.isArray(res.data?.projects) && res.data.projects.length > 0) {
            setProjects(mergeWithFallback(res.data.projects));
            return;
          }
        } catch {
          // Continue to next endpoint or fallback
        }
      }

      // If both endpoints unavailable, use cached fallback projects
      setProjects(normalizeProjects(fallbackProjects));
    };

    fetchProjects();
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.tag || "Personal"))),
  ];

  const featured = projects.find((p) => p.featured) || projects[0];
  const showFeatured =
    activeFilter === "All" || (featured && featured.tag === activeFilter);

  const filteredProjects =
    activeFilter === "All"
      ? projects.filter((p) => p._id !== featured?._id)
      : showFeatured
      ? projects.filter((p) => p.tag === activeFilter && p._id !== featured?._id)
      : projects.filter((p) => p.tag === activeFilter);

  const openModal = useCallback((project) => setSelectedProject(project), []);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="sec-head">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            03 — Work
          </motion.p>
          <motion.h2
            className="h2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Featured <span className="grad">Projects</span>
          </motion.h2>
          <motion.p
            className="sec-desc"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16 }}
          >
            A selection of projects I've built — from full-stack web apps to
            cloud-powered tools.
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div
          className="pj-filters"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              className={`pj-filter ${activeFilter === cat ? "active" : ""}`}
              onClick={() => setActiveFilter(cat)}
            >
              {activeFilter === cat && (
                <motion.span
                  className="pj-filter-bg"
                  layoutId="activeFilter"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="pj-filter-label">{cat}</span>
            </button>
          ))}
        </motion.div>

        {/* Featured */}
        {showFeatured && featured && (
          <motion.div
            className="pj-featured-wrap"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ "--tc": tagColor(featured.tag) }}
          >
            <div className="pj-featured-glow" />
            <div
              className="card3d pj-featured"
              onClick={() => openModal(featured)}
            >
              <Tilt
                tiltMaxAngleX={8}
                tiltMaxAngleY={8}
                scale={1.02}
                transitionSpeed={900}
                glareEnable
                glareMaxOpacity={0.18}
                glareColor="#ffa21f"
                glarePosition="all"
                glareBorderRadius="16px"
                className="pj-featured-tilt tilt3d"
              >
                <div className="pj-featured-img">
                  <img
                    src={
                      projectImages[featured.image] ||
                      projectImages["project2.jpg"]
                    }
                    alt={featured.title}
                  />
                  <div className="pj-img-fade" />
                  <span className="pj-featured-label">
                    <span className="status-dot" /> Featured Project
                  </span>
                </div>
              </Tilt>

              <div className="pj-featured-info">
                {featured.tag && (
                  <span className="pj-badge pj-badge-inline">{featured.tag}</span>
                )}
                <h3 className="pj-featured-title">{featured.title}</h3>
                <p className="pj-featured-desc">{featured.description}</p>
                <TechChips tech={featured.tech} />

                <div className="pj-meta">
                  <StatPill icon={FaStar} value={featured.stars || 0} />
                  <StatPill icon={FaCodeBranch} value={featured.forks || 0} />
                </div>

                <div className="pj-actions">
                  <a
                    href={featured.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaGithub size={15} /> View on GitHub
                  </a>
                  {featured.live && (
                    <a
                      href={featured.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaExternalLinkAlt size={13} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Grid */}
        <div
          className={`pj-grid ${
            filteredProjects.length === 1 ? "pj-grid-single" : ""
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project._id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                onClick={() => openModal(project)}
                className="pj-cell"
                style={{ "--tc": tagColor(project.tag) }}
              >
                <Tilt
                  tiltMaxAngleX={10}
                  tiltMaxAngleY={10}
                  scale={1.03}
                  transitionSpeed={800}
                  glareEnable
                  glareMaxOpacity={0.14}
                  glareColor="#ffa21f"
                  glarePosition="all"
                  glareBorderRadius="22px"
                  className="tilt3d"
                >
                  <div className="card3d pj-card">
                    <div className="pj-card-img">
                      <img
                        src={
                          projectImages[project.image] ||
                          projectImages["project2.jpg"]
                        }
                        alt={project.title}
                      />
                      <div className="pj-img-fade" />
                      {project.tag && (
                        <span className="pj-badge">{project.tag}</span>
                      )}
                      <div className="pj-hover">
                        <span className="pj-hover-btn">
                          <FaFolder size={14} /> View Details
                          <FaArrowRight size={11} />
                        </span>
                      </div>
                    </div>

                    <div className="pj-card-body">
                      <h3 className="pj-card-title z2">{project.title}</h3>
                      <p className="pj-card-desc z1">{project.description}</p>
                      <div className="z1">
                        <TechChips tech={project.tech} />
                      </div>

                      <div className="pj-card-foot z1">
                        <div className="pj-meta">
                          <StatPill
                            icon={FaStar}
                            value={project.stars || 0}
                            size={11}
                          />
                          <StatPill
                            icon={FaCodeBranch}
                            value={project.forks || 0}
                            size={11}
                          />
                        </div>
                        <div className="pj-links">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="icon-btn"
                            onClick={(e) => e.stopPropagation()}
                            aria-label="GitHub"
                          >
                            <FaGithub size={15} />
                          </a>
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noreferrer"
                              className="icon-btn"
                              onClick={(e) => e.stopPropagation()}
                              aria-label="Live Demo"
                            >
                              <FaExternalLinkAlt size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {!showFeatured &&
          filteredProjects.length === 0 &&
          activeFilter !== "All" && (
            <motion.div
              className="pj-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <FaFolder size={32} />
              <p>No {activeFilter} projects yet.</p>
            </motion.div>
          )}

        <AnimatePresence>
          {selectedProject && (
            <ProjectModal project={selectedProject} onClose={closeModal} />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default Projects;
