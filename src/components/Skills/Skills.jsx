import "./Skills.css";

function Skills() {
  const skills = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 80 },
    { name: "JavaScript", level: 70 },
    { name: "React", level: 85 },
    { name: "C++",level:95},
    { name: "C",level:88},
    { name: "Python",level:95},
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2>My Skills</h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="skill-card"
              data-level={skill.level}
            >
              <div className="skill-header">
                <h3>{skill.name}</h3>
                <span>{skill.level}%</span>
              </div>

              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;