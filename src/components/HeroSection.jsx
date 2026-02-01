import { useEffect, useState } from "react";

const HeroSection = () => {
  const [displayText, setDisplayText] = useState("");
  const fullText = "WordPress & Frontend Developer";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 80);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "6rem",
      }}
    >
      {/* Background elements */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            top: "25%",
            left: "25%",
            width: "300px",
            height: "300px",
            background: "rgba(168, 85, 247, 0.15)",
            borderRadius: "50%",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "25%",
            right: "25%",
            width: "400px",
            height: "400px",
            background: "rgba(6, 182, 212, 0.1)",
            borderRadius: "50%",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div
        className="section-wrapper"
        style={{ position: "relative", zIndex: 10, textAlign: "center" }}
      >
        {/* Greeting badge */}
        <div style={{ marginBottom: "2rem" }}>
          <span className="section-label">👋 Welcome to my portfolio</span>
        </div>

        {/* Main heading */}
        <h1
          style={{
            fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
            fontWeight: 700,
            marginBottom: "1.5rem",
            color: "white",
            lineHeight: 1.1,
          }}
        >
          Hello, I'm{" "}
          <span className="text-gradient" style={{ position: "relative" }}>
            Abdul Hadi
          </span>
        </h1>

        {/* Typing subtitle */}
        <div
          style={{
            height: "2.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "1.5rem",
          }}
        >
          <p
            style={{
              fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
              color: "#94a3b8",
              fontWeight: 300,
            }}
          >
            {displayText}
            <span
              style={{
                display: "inline-block",
                width: "3px",
                height: "1.5rem",
                backgroundColor: "#a855f7",
                marginLeft: "4px",
                animation: "glow 1s ease-in-out infinite alternate",
              }}
            />
          </p>
        </div>

        {/* Description */}
        <p
          style={{
            color: "#94a3b8",
            fontSize: "1.125rem",
            maxWidth: "600px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.7,
          }}
        >
          I craft beautiful, high-performance websites that help businesses
          grow. Specializing in WordPress development and modern frontend
          technologies.
        </p>

        {/* CTA buttons */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a href="#projects" className="btn-primary">
            View My Work
          </a>
          <a href="#contact" className="btn-secondary">
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
