import { useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
import { profile } from "../data/portfolioData";

const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="custom-nav">
      <div className="container nav-inner">
        <a className="logo-text" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="code-bracket">&lt;</span>
          Sourav<span className="code-accent">.dev</span>
          <span className="code-bracket">/&gt;</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? "active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.resumePath}
            download="Sourav_Ghodake_Resume.pdf"
            className="nav-resume-btn"
            onClick={() => setMenuOpen(false)}
          >
            <FileDown size={15} />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
