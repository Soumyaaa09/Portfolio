import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

const experiences = [
  {
    id: "thiranex-internship",
    type: "Internship",
    initials: "TH",
    period: "1 Month · 10 April 2026 – 10 May 2026",
    title: "Web Development Intern",
    company: "Thiranex",
    description:
      "Completed a 1-month Web Development internship focused on building web applications and practical frontend and backend web development tasks.",
    responsibilities: [
      "Contributed to web application development and responsive UI implementation.",
      "Completed practical web development tasks and feature implementations.",
    ],
    tags: ["Web Development", "Web Applications"],
    current: false,
  },
  {
    id: "codec-internship",
    type: "Internship",
    initials: "CT",
    period: "1 Month · 15 May 2026 – 15 Jun 2026",
    title: "Full Stack Developer Intern",
    company: "Codec Technologies Pvt. Ltd.",
    description:
      "Completed the 1-month AICTE & ICAC approved internship program as a Full Stack Developer Intern via the National Internship Portal.",
    responsibilities: [
      "Completed the structured 1-month AICTE & ICAC approved Full Stack Developer internship program.",
      "Applied full-stack development practices across practical web application tasks.",
    ],
    tags: ["Full Stack Development", "AICTE & ICAC Approved"],
    current: false,
  },
  {
    id: "centurion-bca",
    type: "Education",
    initials: "CU",
    period: "2024 — Present",
    title: "BCA Student",
    company: "Centurion University of Technology and Management",
    description:
      "Pursuing Bachelor of Computer Applications with focus on cloud computing, backend development, and IoT systems. Building production projects with Python, React, and AWS.",
    responsibilities: [],
    tags: ["Python", "React", "AWS", "IoT", "PostgreSQL"],
    current: true,
  },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="section-padding bg-primary">
      <div className="section-container">
        {/* Header */}
        <motion.div {...fade()} className="mb-16">
          <span className="section-label">Experience</span>
          <h2 className="section-title">
            My <span className="text-text">journey</span>
          </h2>
          <p className="section-subtitle">
            Internships, hands-on engineering experience, and academic foundation.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative max-w-3xl mx-auto">
          {/* Background vertical line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />
          {/* Scroll-driven animated progress line */}
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-accent origin-top"
          />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pl-12 md:pl-16"
              >
                {/* Timeline Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 22,
                    delay: i * 0.12 + 0.08,
                  }}
                  className={`absolute left-[11px] md:left-[19px] top-6 w-3 h-3 rounded-full border-2 ${
                    exp.current
                      ? "bg-accent border-accent shadow-md shadow-accent/30"
                      : "bg-primary border-border"
                  }`}
                />

                {exp.current && (
                  <div className="absolute left-[8px] md:left-[16px] top-[21px] w-[18px] h-[18px] rounded-full bg-accent/20 animate-ping" />
                )}

                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25 }}
                  className="card card-hover p-6 md:p-7"
                >
                  {/* Top Badges & Duration */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-medium text-text bg-accent-light border border-border px-2.5 py-0.5 rounded-full">
                        {exp.type}
                      </span>
                      {exp.current && (
                        <span className="text-[11px] font-medium text-text bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 px-2.5 py-0.5 rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium text-text-secondary">
                      {exp.period}
                    </span>
                  </div>

                  {/* Organization + Role */}
                  <div className="flex items-start gap-3.5 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-accent-light border border-border text-text flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {exp.initials}
                    </div>
                    <div>
                      <h3 className="text-base md:text-lg font-semibold text-text leading-snug">
                        {exp.title}
                      </h3>
                      <p className="text-sm text-text-secondary flex items-center gap-1.5 mt-0.5">
                        {exp.type === "Education" ? (
                          <FaGraduationCap size={12} className="opacity-60" />
                        ) : (
                          <FaBriefcase size={11} className="opacity-60" />
                        )}
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-text-secondary leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  {/* Responsibilities */}
                  {exp.responsibilities.length > 0 && (
                    <ul className="space-y-1.5 mb-4 pl-4 list-disc text-sm text-text-secondary">
                      {exp.responsibilities.map((item, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Skills / Technologies */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/60">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[11px] font-medium bg-secondary border border-border text-text-secondary rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
