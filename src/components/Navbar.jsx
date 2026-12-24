import { useEffect, useState } from "react";
import { Command, FileDown, Menu, X } from "lucide-react";
import { profile } from "../data/portfolioData";

const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const themes = [
  { id: "cyan", label: "Cyan theme", color: "#38bdf8" },
  { id: "emerald", label: "Emerald theme", color: "#34d399" },
  { id: "violet", label: "Violet theme", color: "#a78bfa" },
];

export default function Navbar({
  activeSection,
  theme,
  onChangeTheme,
  onOpenPalette,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`custom-nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a
          className="logo-text"
          href="#home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="logo-dot" aria-hidden="true" />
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
          <div className="nav-menu-pill">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${
                  activeSection === item.id ? "active" : ""
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="cmd-trigger-btn"
              onClick={() => {
                setMenuOpen(false);
                onOpenPalette();
              }}
              title="Open Command Palette (Ctrl+K)"
              aria-label="Open Command Palette"
            >
              <Command size={13} />
              <span>K</span>
            </button>

            <div
              className="theme-switcher"
              role="group"
              aria-label="Accent color"
            >
              {themes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`theme-dot ${theme === t.id ? "active" : ""}`}
                  style={{ backgroundColor: t.color }}
                  onClick={() => onChangeTheme(t.id)}
                  title={t.label}
                  aria-label={t.label}
                />
              ))}
            </div>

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
      </div>
    </nav>
  );
}
