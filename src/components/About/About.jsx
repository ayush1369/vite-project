import "./About.css";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <h2>About Me</h2>

        <div className="about-content">
          <div className="about-text">
            <h3>Hello, I'm Ayush 👋</h3>

            <p>
              I am a passionate Full-Stack Web Developer specializing in
              HTML, CSS, JavaScript, React, and Node.js. I enjoy building
              responsive, user-friendly, and modern web applications that
              provide excellent user experiences.
            </p>

            <p>
              I love learning new technologies, solving real-world problems,
              and creating clean, efficient, and scalable applications.
              My goal is to become a skilled software developer and contribute
              to innovative projects.
            </p>

            <a href="#contact-form" className="about-btn">
              Hire Me
            </a>
          </div>

          <div className="about-image">
            <img
              src="mypic.jpeg"
              alt="Ayush"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;