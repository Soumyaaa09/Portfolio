import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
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
import floodwatchImg from "../assets/floodwatch.jpg";
import pgManagementImg from "../assets/pg_management.jpg";

const projectImages = {
  "project1.png": project1,
  "project2.jpg": project2,
  "project3.jpg": project3,
  "nextstep_ai.png": nextstepAiImg,
  "blog_platform.png": blogPlatformImg,
  "ecommerce_platform.png": ecommerceImg,
  "task_management.png": taskManagementImg,
  "portfolio_website.png": portfolioWebsiteImg,
  "floodwatch.jpg": floodwatchImg,
  "pg_management.jpg": pgManagementImg,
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
    title: "FloodWatch — Flood Risk Monitoring",
    description:
      "Odisha rainfall monitoring and hydrological decision-support platform for the Mahanadi Delta. Features Open-Meteo weather ingestion, rainfall risk engine with Antecedent Rainfall Indicators (ARI), alert lifecycle management, and PostgreSQL/PostGIS RLS security.",
    tech: "Python • FastAPI • React.js • Tailwind CSS • PostgreSQL • Supabase • Docker",
    image: "floodwatch.jpg",
    github: "https://github.com/Soumyaaa09/flood-risk-monitoring",
    live: "",
    featured: false,
    stars: 0,
    forks: 0,
    tag: "Full Stack",
  },
  {
    _id: "7",
    title: "Portfolio Website",
    description:
      "Modern responsive developer portfolio with smooth animations, interactive category filtering, clean UI, and Supabase PostgreSQL backend.",
    tech: "React.js • Node.js • Supabase • Framer Motion • Vite",
    image: "portfolio_website.png",
    github: "https://github.com/Soumyaaa09/Portfolio",
    live: "https://portfolio-nu-mocha-89.vercel.app",
    featured: false,
    stars: 10,
    forks: 2,
    tag: "Frontend",
  },
  {
    _id: "8",
    title: "Student PG Management System",
    description:
      "Internal single-building PG management portal with dedicated PG Owner and Student workspaces, PostgreSQL Row Level Security (RLS), role-based routing, and owner-verified student onboarding.",
    tech: "React.js • Vite • Tailwind CSS • Supabase • PostgreSQL • Recharts",
    image: "pg_management.jpg",
    github: "https://github.com/Soumyaaa09/PG-Management-Portal",
    live: "",
    featured: false,
    stars: 0,
    forks: 0,
    tag: "Full Stack",
  },
];

const tagColors = {
  "Full Stack": "#000000",
  Cloud: "#000000",
  Frontend: "#000000",
  "AI / ML": "#000000",
  Personal: "#000000",
};
const tagColor = (tag) => tagColors[tag] || tagColors.Personal;

/* ── Data helpers (preserved logic) ── */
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
    else if (lowerTitle.includes("flood")) image = "floodwatch.jpg";
    else if (lowerTitle.includes("pg")) image = "pg_management.jpg";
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
      !lower.includes("ecommerce") &&
      !lower.includes("task management")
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

/* ── TechChips ── */
const TechChips = ({ tech }) => (
  <div className="flex flex-wrap gap-1.5 mt-3">
    {(tech || "")
      .split("•")
      .filter((t) => t.trim())
      .map((t) => (
        <span
          className="px-2.5 py-1 text-[11px] font-medium bg-secondary text-text-secondary rounded-full"
          key={t}
        >
          {t.trim()}
        </span>
      ))}
  </div>
);

/* ── Project Modal ── */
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
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="relative bg-primary border border-border rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        <button
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 backdrop-blur text-text-secondary hover:text-text hover:bg-white shadow-sm transition-all"
          onClick={onClose}
          aria-label="Close modal"
        >
          <FaTimes size={14} />
        </button>

        <div className="relative h-56 overflow-hidden rounded-t-2xl">
          <img
            src={projectImages[project.image] || projectImages["project2.jpg"]}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          {project.tag && (
            <span
              className="absolute top-4 left-4 px-3 py-1 text-xs font-medium rounded-full text-white"
              style={{ backgroundColor: tagColor(project.tag) }}
            >
              {project.tag}
            </span>
          )}
        </div>

        <div className="p-6 md:p-8">
          <h3 className="text-xl font-bold text-text mb-3">{project.title}</h3>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            {project.description}
          </p>
          <TechChips tech={project.tech} />

          <div className="flex items-center gap-4 mt-5 text-xs text-text-secondary">
            <span className="inline-flex items-center gap-1">
              <FaStar size={12} /> {project.stars || 0} stars
            </span>
            <span className="inline-flex items-center gap-1">
              <FaCodeBranch size={12} /> {project.forks || 0} forks
            </span>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-sm"
            >
              <FaGithub size={15} /> View on GitHub
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary text-sm"
              >
                <FaExternalLinkAlt size={12} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Main Projects Component ── */
export default function Projects() {
  const [projects, setProjects] = useState(() =>
    normalizeProjects(fallbackProjects)
  );
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      const isLocal =
        typeof window !== "undefined" &&
        (window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1");
      const prodApi = "https://portfolio-kymh.onrender.com/api/projects";
      const localApi = "http://localhost:5000/api/projects";
      const endpoints = isLocal ? [localApi, prodApi] : [prodApi];

      for (const url of endpoints) {
        try {
          const res = await axios.get(url, { timeout: 4000 });
          if (Array.isArray(res.data) && res.data.length > 0) {
            setProjects(mergeWithFallback(res.data));
            return;
          } else if (
            Array.isArray(res.data?.projects) &&
            res.data.projects.length > 0
          ) {
            setProjects(mergeWithFallback(res.data.projects));
            return;
          }
        } catch {
          // Continue to next endpoint or fallback
        }
      }

      setProjects(normalizeProjects(fallbackProjects));
    };

    fetchProjects();
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.tag || "Personal"))),
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.tag === activeFilter);

  const openModal = useCallback((project) => setSelectedProject(project), []);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="projects" className="section-padding bg-primary">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-label">Projects</span>
          <h2 className="section-title">
            Featured <span className="text-text">work</span>
          </h2>
          <p className="section-subtitle">
            A selection of projects I've built — from full-stack web apps to
            cloud-powered tools.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="flex flex-wrap gap-2 mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                activeFilter === cat
                  ? "text-btn-text"
                  : "text-text-secondary hover:text-text bg-secondary hover:bg-border"
              }`}
            >
              {activeFilter === cat && (
                <motion.span
                  layoutId="projectFilter"
                  className="absolute inset-0 bg-accent rounded-full"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project._id || project.title}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                onClick={() => openModal(project)}
                className="card card-hover !border-text/80 hover:!border-text shadow-sm cursor-pointer group overflow-hidden"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden border-b border-text/15">
                  <img
                    src={
                      projectImages[project.image] ||
                      projectImages["project2.jpg"]
                    }
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {project.tag && (
                    <span
                      className="absolute top-3 left-3 px-2.5 py-0.5 text-[10px] font-semibold rounded-full text-white"
                      style={{ backgroundColor: tagColor(project.tag) }}
                    >
                      {project.tag}
                    </span>
                  )}
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur text-text text-xs font-medium rounded-full shadow-lg">
                      <FaFolder size={12} /> View Details <FaArrowRight size={10} />
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5">
                  <h3 className="text-base font-semibold text-text mb-1.5 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 mb-3">
                    {project.description}
                  </p>
                  <TechChips tech={project.tech} />

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-3 text-xs text-text-secondary">
                      <span className="inline-flex items-center gap-1">
                        <FaStar size={11} /> {project.stars || 0}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FaCodeBranch size={11} /> {project.forks || 0}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="w-8 h-8 flex items-center justify-center rounded-full text-text-secondary hover:text-accent hover:bg-accent-light transition-all"
                        onClick={(e) => e.stopPropagation()}
                        aria-label="GitHub"
                      >
                        <FaGithub size={14} />
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="w-8 h-8 flex items-center justify-center rounded-full text-text-secondary hover:text-accent hover:bg-accent-light transition-all"
                          onClick={(e) => e.stopPropagation()}
                          aria-label="Live Demo"
                        >
                          <FaExternalLinkAlt size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && activeFilter !== "All" && (
          <motion.div
            className="text-center py-16 text-text-secondary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <FaFolder size={28} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">No {activeFilter} projects yet.</p>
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
