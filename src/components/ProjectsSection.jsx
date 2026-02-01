import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

const ProjectsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [filter, setFilter] = useState("All");
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const categories = ["All", "WordPress", "Static Website", "Data Entry"];
  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" ref={sectionRef} style={{ padding: "6rem 0" }}>
      <div className="section-wrapper">
        {/* Section Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "3rem",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s ease",
          }}
        >
          <span className="section-label">My Work</span>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
              fontWeight: 700,
              marginBottom: "1rem",
              color: "white",
            }}
          >
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p
            style={{
              color: "#94a3b8",
              fontSize: "1.125rem",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            A collection showcasing my skills in WordPress, static websites, and
            data management.
          </p>
        </div>

        {/* Filter Buttons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1rem",
            marginBottom: "3rem",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s ease 0.1s",
          }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`filter-btn ${filter === category ? "active" : ""}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {filteredProjects.map((project, index) => (
            <Link
              key={project.id}
              to={`/project/${project.slug}`}
              className="project-card"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.5s ease ${index * 0.1}s`,
              }}
            >
              {/* Project Image */}
              <div className="project-card-image">
                <img src={project.image} alt={project.title} />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, #0a0a0f, transparent 50%)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: "1rem",
                    left: "1rem",
                    padding: "0.25rem 0.75rem",
                    fontSize: "0.75rem",
                    fontWeight: 500,
                    color: "white",
                    backgroundColor: "rgba(168, 85, 247, 0.8)",
                    borderRadius: "9999px",
                  }}
                >
                  {project.category}
                </span>
              </div>

              {/* Project Info */}
              <div className="project-card-content">
                <h3
                  style={{
                    fontSize: "1.125rem",
                    fontWeight: 700,
                    color: "white",
                    marginBottom: "0.5rem",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  className="line-clamp-2"
                  style={{
                    color: "#94a3b8",
                    fontSize: "0.875rem",
                    marginBottom: "1rem",
                  }}
                >
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div
                  style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}
                >
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="tech-badge">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
