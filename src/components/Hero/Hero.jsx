import "./Hero.css";

function Hero() {
  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
  }

  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <h3>{greeting} 👋</h3>

        <h1>
          Hi, I'm <span className="highlight">Ayush</span>
        </h1>

        <h2>Full Stack Web Developer</h2>

        <p className="tagline">
          I design and build modern, responsive, and user-friendly web
          applications using HTML, CSS, JavaScript, React, and Node.js.
        </p>

        <div className="hero-buttons">
          <a href="#project" className="btn btn-primary">
            View Projects
          </a>

          <a href="#contact-form" className="btn btn-secondary">
            Hire Me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;