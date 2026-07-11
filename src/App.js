import "./App.css";
import { useState } from "react";

function App() {
  const [selectedSkill, setSelectedSkill] = useState("");

  const skills = {
    AWS: {
      title: "Amazon Web Services (AWS)",
      description:
        "Experienced with deploying scalable cloud infrastructure using EC2, IAM, VPC, Security Groups, S3 and Load Balancers.",
      projects:
        "Portfolio Deployment • Cloud Infrastructure • EC2 Hosting",
    },

    Docker: {
      title: "Docker",
      description:
        "Containerized React applications and automated deployments using Docker images and Docker Compose.",
      projects:
        "Dockerized React App • Multi-stage Build",
    },

    Jenkins: {
      title: "Jenkins",
      description:
        "Built CI/CD pipelines for automatic build, testing and deployment using Jenkins.",
      projects:
        "CI/CD Pipeline • Automated Deployment",
    },

    Linux: {
      title: "Linux",
      description:
        "Ubuntu administration, package management, permissions, shell scripting and server configuration.",
      projects:
        "Server Management • Bash Automation",
    },

    GitHub: {
      title: "Git & GitHub",
      description:
        "Version control, Git workflows, GitHub repositories and collaboration.",
      projects:
        "Source Control • Branch Management",
    },
  };

  return (
    <div className="App">
      <section className="hero">
        <h1>
          Muhammad <span>Ahmad</span>
        </h1>

        <h2>DevOps Engineer</h2>

        <p>
          Passionate about Cloud, Automation, Linux, Docker and CI/CD.
          Building scalable and secure infrastructure with modern DevOps
          practices.
        </p>
      </section>

      <section className="skills">
        <h2>Tech Stack</h2>

        <div className="skills-grid">
          {Object.entries(skills).map(([skill, data]) => (
            <div
              key={skill}
              className="card"
              onClick={() => setSelectedSkill(skill)}
            >
              <h3>{skill}</h3>
              <p>Click to Explore</p>
            </div>
          ))}
        </div>
      </section>

      {selectedSkill !== "" && (
        <section className="project-card">
          <h2>{skills[selectedSkill].title}</h2>

          <p>{skills[selectedSkill].description}</p>

          <h3>Projects</h3>

          <p>{skills[selectedSkill].projects}</p>

          <button
            className="btn primary"
            onClick={() => setSelectedSkill("")}
          >
            Close
          </button>
        </section>
      )}

      <footer>
        © 2026 Muhammad Ahmad | DevOps Engineer
      </footer>
    </div>
  );
}

export default App;
