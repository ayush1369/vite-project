import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <h3 className="footer-logo">Ayush</h3>

        <p className="footer-text">
          Full-Stack Web Developer specializing in HTML, CSS, JavaScript,
          React, and Node.js.
        </p>

        <nav className="footer-socials" aria-label="Social media links">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </nav>

        <p className="footer-copy">
          © {year} Ayush. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;