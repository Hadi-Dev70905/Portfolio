import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "GitHub", icon: "📂", url: "#" },
    { name: "LinkedIn", icon: "💼", url: "#" },
    { name: "Twitter", icon: "🐦", url: "#" },
    { name: "Email", icon: "✉️", url: "mailto:hello@abdulhadi.dev" },
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer
      style={{ backgroundColor: "#12121a", borderTop: "1px solid #252532" }}
    >
      <div className="section-wrapper" style={{ padding: "4rem 2rem" }}>
        {/* Footer Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          {/* Brand */}
          <div>
            <Link
              to="/"
              style={{
                display: "inline-block",
                fontSize: "1.5rem",
                fontWeight: 700,
                textDecoration: "none",
                marginBottom: "1rem",
              }}
            >
              <span className="text-gradient">Abdul</span>
              <span style={{ color: "white" }}>Hadi</span>
            </Link>
            <p
              style={{
                color: "#94a3b8",
                fontSize: "0.875rem",
                lineHeight: 1.7,
                marginBottom: "1.5rem",
                maxWidth: "280px",
              }}
            >
              WordPress Developer & Frontend Specialist creating beautiful,
              functional websites that drive results.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="social-link"
                  aria-label={social.name}
                  style={{ fontSize: "1rem" }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              style={{
                color: "white",
                fontWeight: 600,
                fontSize: "1.125rem",
                marginBottom: "1.5rem",
              }}
            >
              Quick Links
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {quickLinks.map((link) => (
                <li key={link.name} style={{ marginBottom: "0.75rem" }}>
                  <a
                    href={link.href}
                    style={{
                      color: "#94a3b8",
                      fontSize: "0.875rem",
                      textDecoration: "none",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "#a855f7")}
                    onMouseLeave={(e) => (e.target.style.color = "#94a3b8")}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3
              style={{
                color: "white",
                fontWeight: 600,
                fontSize: "1.125rem",
                marginBottom: "1.5rem",
              }}
            >
              Get In Touch
            </h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                fontSize: "0.875rem",
                color: "#94a3b8",
              }}
            >
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "1rem",
                }}
              >
                <span>📍</span>
                <span>Lahore, Pakistan</span>
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "1rem",
                }}
              >
                <span>✉️</span>
                <a
                  href="mailto:hello@abdulhadi.dev"
                  style={{ color: "#94a3b8", textDecoration: "none" }}
                  onMouseEnter={(e) => (e.target.style.color = "#a855f7")}
                  onMouseLeave={(e) => (e.target.style.color = "#94a3b8")}
                >
                  hello@abdulhadi.dev
                </a>
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                }}
              >
                <span>📱</span>
                <span>Available for freelance</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            paddingTop: "2rem",
            borderTop: "1px solid #252532",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <p style={{ color: "#64748b", fontSize: "0.875rem", margin: 0 }}>
            © {currentYear} Abdul Hadi. All rights reserved.
          </p>
          <p style={{ color: "#64748b", fontSize: "0.875rem", margin: 0 }}>
            Built with <span style={{ color: "#ec4899" }}>♥</span> using React &
            Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
