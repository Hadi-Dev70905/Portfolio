import { useEffect, useRef, useState } from "react";

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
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

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitStatus("success");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitStatus(null), 3000);
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      value: "abdulhadihyhello@gmail.com",
      link: "mailto:abdulhadihyhello@gmail.com",
    },
    { icon: "📍", title: "Location", value: "Karachi, Pakistan" },
    { icon: "💼", title: "Availability", value: "Open for freelance" },
  ];

  return (
    <section
      id="contact"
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
          <span className="section-label">Get In Touch</span>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
              fontWeight: 700,
              marginBottom: "1rem",
              color: "white",
            }}
          >
            Let's Work <span className="text-gradient">Together</span>
          </h2>
          <p
            style={{
              color: "#94a3b8",
              fontSize: "1.125rem",
              maxWidth: "500px",
              margin: "0 auto",
            }}
          >
            Have a project in mind? Send me a message.
          </p>
        </div>

        {/* Contact Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
          }}
        >
          {/* Left - Contact Info */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(-30px)",
              transition: "all 0.7s ease 0.1s",
            }}
          >
            {contactInfo.map((info) => (
              <div key={info.title} className="contact-info-card">
                <div
                  style={{ display: "flex", alignItems: "center", gap: "1rem" }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "8px",
                      backgroundColor: "rgba(168, 85, 247, 0.1)",
                      fontSize: "1.5rem",
                      flexShrink: 0,
                    }}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <h3
                      style={{
                        color: "white",
                        fontWeight: 500,
                        marginBottom: "0.25rem",
                      }}
                    >
                      {info.title}
                    </h3>
                    {info.link ? (
                      <a
                        href={info.link}
                        style={{
                          color: "#94a3b8",
                          fontSize: "0.875rem",
                          textDecoration: "none",
                        }}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p
                        style={{
                          color: "#94a3b8",
                          fontSize: "0.875rem",
                          margin: 0,
                        }}
                      >
                        {info.value}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="contact-info-card">
              <h3
                style={{
                  color: "white",
                  fontWeight: 500,
                  marginBottom: "1rem",
                }}
              >
                Follow Me
              </h3>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                {["G", "L", "T", "D"].map((letter) => (
                  <a key={letter} href="#" className="social-link">
                    {letter}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(30px)",
              transition: "all 0.7s ease 0.2s",
            }}
          >
            <form
              onSubmit={handleSubmit}
              style={{
                padding: "2rem",
                borderRadius: "1rem",
                backgroundColor: "rgba(18, 18, 26, 0.8)",
                border: "1px solid rgba(168, 85, 247, 0.2)",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                  marginBottom: "1rem",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      color: "white",
                      fontWeight: 500,
                      marginBottom: "0.5rem",
                      fontSize: "0.875rem",
                    }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="form-input"
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      color: "white",
                      fontWeight: 500,
                      marginBottom: "0.5rem",
                      fontSize: "0.875rem",
                    }}
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="form-input"
                  />
                </div>
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <label
                  style={{
                    display: "block",
                    color: "white",
                    fontWeight: 500,
                    marginBottom: "0.5rem",
                    fontSize: "0.875rem",
                  }}
                >
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project Inquiry"
                  className="form-input"
                />
              </div>

              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  style={{
                    display: "block",
                    color: "white",
                    fontWeight: 500,
                    marginBottom: "0.5rem",
                    fontSize: "0.875rem",
                  }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="form-input"
                  style={{ resize: "none" }}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary"
                style={{
                  width: "100%",
                  padding: "1rem",
                  opacity: isSubmitting ? 0.5 : 1,
                }}
              >
                {isSubmitting ? "Sending..." : "Send Message →"}
              </button>

              {submitStatus === "success" && (
                <div
                  style={{
                    marginTop: "1rem",
                    padding: "1rem",
                    textAlign: "center",
                    fontSize: "0.875rem",
                    color: "#4ade80",
                    backgroundColor: "rgba(74, 222, 128, 0.1)",
                    border: "1px solid rgba(74, 222, 128, 0.3)",
                    borderRadius: "8px",
                  }}
                >
                  ✅ Message sent successfully!
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
