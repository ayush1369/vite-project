import "./Project.css";

function Project() {
  const projects = [
    {
      id: 1,
      title: "Weather App",
      description:
        "A real-time weather dashboard built using the OpenWeather API.",
      image: "projectt.jpg",
      technologies: ["React", "API"],
      liveDemo: "#",
      github: "#",
      category: "Web",
      year: "2026",
    },
    {
      id: 2,
      title: "Portfolio Website",
      description:
        "A modern responsive portfolio website built with React and Vite.",
      image: "projectt.jpg",
      technologies: ["React", "CSS"],
      liveDemo: "#",
      github: "#",
      category: "Portfolio",
      year: "2026",
    },
    {
      id: 3,
      title: "Todo App",
      description:
        "A task management application with CRUD operations and local storage.",
      image: "projectt.jpg",
      technologies: ["JavaScript", "HTML", "CSS"],
      liveDemo: "#",
      github: "#",
      category: "Web",
      year: "2026",
    },
  ];

  return (
    <section id="project" className="project-section">
      <div className="container">
        <h2>My Projects</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              key={project.id}
              className="project-card"
              data-category={project.category}
              data-year={project.year}
            >
              <img src={project.image} alt={project.title} />

              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-buttons">
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;