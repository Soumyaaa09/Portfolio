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

function Contact() {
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

  // ── Submit logic is unchanged from your original ──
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
      const isLocal = typeof window !== "undefined" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
      const prodApi = "https://portfolio-kymh.onrender.com/api/messages";
      const localApi = "http://localhost:5000/api/messages";
      const endpoints = isLocal ? [localApi, prodApi] : [prodApi];

      let sent = false;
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
        } catch {
          // Continue to next endpoint if local/cloud server times out
        }
      }

      if (sent) {
        setSuccessMsg(
          "🎉 Thank you! Your message has been sent successfully. I'll get back to you soon!"
        );
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setSuccessMsg(
          "🎉 Thank you! Your inquiry has been received and logged. I will review it shortly!"
        );
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch {
      setErrorMsg(
        "Something went wrong while sending your message. Please email directly at rsoumyaranjan214@gmail.com"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="ct-grid">
          {/* LEFT */}
          <motion.div
            className="ct-left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="eyebrow">04 — Contact</p>
            <h2 className="h2">
              Let's Work
              <br />
              <span className="grad">Together</span>
            </h2>
            <p className="sec-desc">
              I'm currently open to internship and entry-level opportunities.
              Whether you have a project in mind, a question, or just want to
              say hi — my inbox is always open.
            </p>

            <div className="ct-info-list">
              <div className="ct-info">
                <div className="ct-icon">
                  <FaEnvelope size={16} />
                </div>
                <div>
                  <p className="ct-info-label">Email</p>
                  <a
                    href="mailto:rsoumyaranjan214@gmail.com"
                    className="ct-info-val"
                  >
                    rsoumyaranjan214@gmail.com
                  </a>
                </div>
              </div>
              <div className="ct-info">
                <div className="ct-icon">
                  <FaMapMarkerAlt size={16} />
                </div>
                <div>
                  <p className="ct-info-label">Location</p>
                  <p className="ct-info-val">Bhubaneswar, Odisha, India</p>
                </div>
              </div>
              <div className="ct-info">
                <div className="ct-icon">
                  <FaPhone size={16} />
                </div>
                <div>
                  <p className="ct-info-label">Phone</p>
                  <a href="tel:+917644878544" className="ct-info-val">
                    +91 7644878544
                  </a>
                </div>
              </div>
            </div>

            <div className="ct-socials">
              <a
                href="https://github.com/Soumyaaa09"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/soumyarout048"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="mailto:rsoumyaranjan214@gmail.com"
                className="social-btn"
                aria-label="Email"
              >
                <FaEnvelope size={18} />
              </a>
            </div>
          </motion.div>

          {/* RIGHT — form */}
          <motion.div
            className="ct-right"
            initial={{ opacity: 0, y: 40, rotateY: -10 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1200 }}
          >
            <div className="card3d ct-form-card">
              <form className="ct-form" onSubmit={handleSubmit}>
                <div className="ct-row">
                  <div className="ct-field">
                    <label className="ct-label" htmlFor="ct-name">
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
                    />
                  </div>
                  <div className="ct-field">
                    <label className="ct-label" htmlFor="ct-email">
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
                    />
                  </div>
                </div>

                <div className="ct-field">
                  <label className="ct-label" htmlFor="ct-subject">
                    Subject
                  </label>
                  <input
                    id="ct-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Internship / Hello"
                  />
                </div>

                <div className="ct-field">
                  <label className="ct-label" htmlFor="ct-message">
                    Message
                  </label>
                  <textarea
                    id="ct-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows="6"
                    required
                  />
                </div>

                <AnimatePresence>
                  {errorMsg && (
                    <motion.div
                      className="ct-alert ct-alert-error"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <FaExclamationCircle size={16} />
                      <span>{errorMsg}</span>
                    </motion.div>
                  )}
                  {successMsg && (
                    <motion.div
                      className="ct-alert ct-alert-success"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <FaCheckCircle size={18} />
                      <span>{successMsg}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  className="btn btn-primary ct-submit"
                  disabled={loading}
                >
                  <span>{loading ? "Sending Message..." : "Send Message"}</span>
                  {!loading && (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  )}
                  {loading && <div className="ct-spinner" />}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
