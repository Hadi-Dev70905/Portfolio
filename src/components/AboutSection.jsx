import { useEffect, useRef, useState } from "react";

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "30+", label: "Happy Clients" },
    { number: "5+", label: "Years Experience" },
    { number: "100%", label: "Client Satisfaction" },
  ];

  const skills = [
    "WordPress",
    "PHP",
    "JavaScript",
    "React",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Git",
    "MySQL",
    "REST APIs",
    "Figma",
    "SEO",
  ];

  return (
    <section id="about" ref={sectionRef} style={{ padding: "6rem 0" }}>
      <div className="section-wrapper">
        {/* Main content - 2 columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "4rem",
            alignItems: "center",
            marginBottom: "4rem",
          }}
        >
          {/* Image Side */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(-40px)",
              transition: "all 0.7s ease",
            }}
          >
            <div style={{ position: "relative" }}>
              <div
                style={{
                  width: "280px",
                  height: "280px",
                  borderRadius: "1rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background:
                    "linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(6, 182, 212, 0.1))",
                  border: "2px solid transparent",
                  backgroundImage:
                    "linear-gradient(#12121a, #12121a), linear-gradient(135deg, #a855f7, #06b6d4)",
                  backgroundOrigin: "padding-box, border-box",
                  backgroundClip: "padding-box, border-box",
                  boxShadow: "0 0 40px rgba(168, 85, 247, 0.3)",
                }}
              >
                <span style={{ fontSize: "7rem" }}>👨‍💻</span>
              </div>
              {/* Floating elements */}
              <div
                style={{
                  position: "absolute",
                  top: "-12px",
                  right: "-12px",
                  width: "50px",
                  height: "50px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "12px",
                  background: "rgba(18, 18, 26, 0.95)",
                  border: "1px solid rgba(168, 85, 247, 0.3)",
                  fontSize: "1.5rem",
                }}
              >
                🚀
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "-12px",
                  left: "-12px",
                  width: "45px",
                  height: "45px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "12px",
                  background: "rgba(18, 18, 26, 0.95)",
                  border: "1px solid rgba(168, 85, 247, 0.3)",
                  fontSize: "1.25rem",
                }}
              >
                💡
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(40px)",
              transition: "all 0.7s ease 0.2s",
            }}
          >
            <span className="section-label">About Me</span>

            <h2
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 700,
                marginBottom: "1.5rem",
                color: "white",
                lineHeight: 1.2,
              }}
            >
              Passionate about creating{" "}
              <span className="text-gradient">digital experiences</span>
            </h2>

            <p
              style={{
                color: "#94a3b8",
                marginBottom: "1rem",
                lineHeight: 1.7,
              }}
            >
              I'm Abdul Hadi, a dedicated WordPress developer and frontend
              specialist based in Pakistan. With over 5 years of experience,
              I've helped businesses establish their online presence.
            </p>
            <p
              style={{
                color: "#94a3b8",
                marginBottom: "2rem",
                lineHeight: 1.7,
              }}
            >
              Today, I specialize in building custom WordPress solutions,
              crafting pixel-perfect frontends, and delivering exceptional user
              experiences.
            </p>

            {/* Skills */}
            <div style={{ marginBottom: "2rem" }}>
              <h3
                style={{
                  color: "white",
                  fontWeight: 600,
                  marginBottom: "1rem",
                }}
              >
                Technologies I Work With
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <a href="#contact" className="btn-primary">
              Let's Work Together <span>→</span>
            </a>
          </div>
        </div>

        {/* Stats - 4 columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "1rem",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transition: "all 0.7s ease 0.5s",
          }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <div
                className="text-gradient"
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2rem)",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                {stat.number}
              </div>
              <div style={{ color: "#94a3b8", fontSize: "0.875rem" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
