import { useEffect, useRef, useState } from "react";
import { services } from "../data/projects";

const ServicesSection = () => {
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

  const serviceIcons = {
    "WordPress Development": "🎨",
    "Data Entry": "📊",
    "Static Websites": "⚡",
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{ padding: "6rem 0", backgroundColor: "#12121a" }}
    >
      <div className="section-wrapper">
        {/* Section Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "4rem",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s ease",
          }}
        >
          <span className="section-label">What I Do</span>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
              fontWeight: 700,
              marginBottom: "1rem",
              color: "white",
            }}
          >
            Services I <span className="text-gradient">Offer</span>
          </h2>
          <p
            style={{
              color: "#94a3b8",
              fontSize: "1.125rem",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Comprehensive web development services tailored to meet your
            business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {services.map((service, index) => (
            <div
              key={service.id}
              className="service-card"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.7s ease ${index * 0.15}s`,
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.5rem",
                  borderRadius: "12px",
                  backgroundColor: "rgba(168, 85, 247, 0.1)",
                  fontSize: "2rem",
                }}
              >
                {serviceIcons[service.title]}
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "white",
                  marginBottom: "1rem",
                }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  color: "#94a3b8",
                  marginBottom: "1.5rem",
                  lineHeight: 1.7,
                }}
              >
                {service.description}
              </p>

              {/* Features */}
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      marginBottom: "0.5rem",
                      fontSize: "0.875rem",
                      color: "#94a3b8",
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        backgroundColor: "#a855f7",
                        flexShrink: 0,
                      }}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
