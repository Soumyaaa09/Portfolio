import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

const socials = [
  {
    icon: <FaGithub size={16} />,
    href: "https://github.com/Soumyaaa09",
    label: "GitHub",
  },
  {
    icon: <FaLinkedin size={16} />,
    href: "https://www.linkedin.com/in/soumyarout048",
    label: "LinkedIn",
  },
  {
    icon: <FaEnvelope size={16} />,
    href: "mailto:rsoumyaranjan214@gmail.com",
    label: "Email",
  },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="bg-primary border-t border-border"
    >
      <div className="section-container py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left */}
          <div className="text-center md:text-left">
            <h3 className="text-base font-semibold text-text">
              Soumya Ranjan Rout
            </h3>
            <p className="text-xs text-text-secondary mt-1">
              Aspiring Cloud Engineer & Full Stack Developer
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel={s.href.startsWith("mailto") ? undefined : "noreferrer"}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-text-secondary hover:text-accent hover:border-accent hover:bg-accent-light transition-all"
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
            <a
              href="#hero"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-text-secondary hover:text-accent hover:border-accent hover:bg-accent-light transition-all ml-2"
              aria-label="Back to top"
            >
              <FaArrowUp size={13} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-text-secondary">
            © {new Date().getFullYear()} Soumya Ranjan Rout. All Rights Reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
