import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";
import { HiPaperAirplane } from "react-icons/hi2";

const contactInfo = [
  {
    icon: <FaEnvelope size={16} />,
    label: "Email",
    value: "rsoumyaranjan214@gmail.com",
    href: "mailto:rsoumyaranjan214@gmail.com",
  },
  {
    icon: <FaMapMarkerAlt size={16} />,
    label: "Location",
    value: "Bhubaneswar, Odisha, India",
  },
  {
    icon: <FaPhone size={16} />,
    label: "Phone",
    value: "+91 7644878544",
    href: "tel:+917644878544",
  },
];

const socials = [
  {
    icon: <FaGithub size={18} />,
    href: "https://github.com/Soumyaaa09",
    label: "GitHub",
  },
  {
    icon: <FaLinkedin size={18} />,
    href: "https://www.linkedin.com/in/soumyarout048",
    label: "LinkedIn",
  },
  {
    icon: <FaEnvelope size={18} />,
    href: "mailto:rsoumyaranjan214@gmail.com",
    label: "Email",
  },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setErrorMsg("Please fill in your Name, Email, and Message.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const isLocal =
        typeof window !== "undefined" &&
        (window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1");
      const prodApi = "https://portfolio-kymh.onrender.com/api/messages";
      const localApi = "http://localhost:5000/api/messages";
      const endpoints = isLocal ? [localApi, prodApi] : [prodApi];

      let sent = false;
      let serverError = "";
      for (const url of endpoints) {
        try {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 6000);
          const response = await fetch(url, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
            signal: controller.signal,
          });
          clearTimeout(timeout);

          if (response.ok) {
            sent = true;
            break;
          }

          if (response.status >= 400 && response.status < 500) {
            const errData = await response.json().catch(() => null);
            serverError =
              errData?.message || "Please check your form details and try again.";
            break;
          }
        } catch {
          // Continue to next endpoint
        }
      }

      if (sent) {
        setSuccessMsg(
          "Thank you! Your message has been sent successfully. I'll get back to you soon!"
        );
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setErrorMsg(
          serverError ||
            "Unable to reach the message server right now. Please email directly at rsoumyaranjan214@gmail.com"
        );
      }
    } catch {
      setErrorMsg(
        "Something went wrong. Please email directly at rsoumyaranjan214@gmail.com"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-secondary">
      <div className="section-container">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left — Info */}
          <motion.div {...fade()} className="lg:col-span-2">
            <span className="section-label">Contact</span>
            <h2 className="section-title mb-4">
              Let's work{" "}
              <span className="text-text">together</span>
            </h2>
            <p className="text-text-secondary text-base leading-relaxed mb-8">
              I'm currently open to internship and entry-level opportunities.
              Whether you have a project in mind, a question, or just want to
              say hi — my inbox is always open.
            </p>

            <div className="space-y-5 mb-8">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-light text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary mb-0.5">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-sm font-medium text-text hover:text-accent transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-text">
                        {info.value}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto") ? undefined : "noreferrer"}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-text-secondary hover:text-accent hover:border-accent hover:bg-accent-light transition-all"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div {...fade(0.15)} className="lg:col-span-3">
            <div className="card p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="ct-name"
                      className="block text-sm font-medium text-text mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Soumya Ranjan"
                      required
                      className="w-full px-4 py-3 text-sm bg-secondary border border-border rounded-xl text-text placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="ct-email"
                      className="block text-sm font-medium text-text mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full px-4 py-3 text-sm bg-secondary border border-border rounded-xl text-text placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ct-subject"
                    className="block text-sm font-medium text-text mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="ct-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Internship / Hello"
                    className="w-full px-4 py-3 text-sm bg-secondary border border-border rounded-xl text-text placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ct-message"
                    className="block text-sm font-medium text-text mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="ct-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows="5"
                    required
                    className="w-full px-4 py-3 text-sm bg-secondary border border-border rounded-xl text-text placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none"
                  />
                </div>

                {/* Alerts */}
                <AnimatePresence>
                  {errorMsg && (
                    <motion.div
                      className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      <FaExclamationCircle size={15} />
                      <span>{errorMsg}</span>
                    </motion.div>
                  )}
                  {successMsg && (
                    <motion.div
                      className="flex items-center gap-2 px-4 py-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      <FaCheckCircle size={15} />
                      <span>{successMsg}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  className="btn-primary w-full justify-center py-3.5"
                  disabled={loading}
                >
                  <span>
                    {loading ? "Sending Message..." : "Send Message"}
                  </span>
                  {!loading && <HiPaperAirplane size={16} />}
                  {loading && (
                    <div className="w-4 h-4 border-2 border-btn-text/30 border-t-btn-text rounded-full animate-spin" />
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
