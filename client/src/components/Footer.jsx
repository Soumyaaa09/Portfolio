import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-word" aria-hidden="true">
        ANONYMS
      </div>

      <div className="container footer-inner">
        <div>
          <h3 className="footer-name">SOUMYA RANJAN ROUT</h3>
          <p className="footer-role">
            Aspiring Cloud Engineer &amp; Full Stack Developer
          </p>
        </div>

        <div className="footer-icons">
          <a
            href="https://github.com/Soumyaaa09"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/soumyarout048"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:rsoumyaranjan214@gmail.com"
            className="social-btn"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
          <a href="#hero" className="social-btn" aria-label="Back to top">
            <FaArrowUp />
          </a>
        </div>
      </div>

      <p className="copyright">
        © 2026 Soumya Ranjan Rout. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
