import { useEffect, useState } from "react";
import { Code2, Coffee, Download, Github, Linkedin, Rocket, Terminal } from "lucide-react";
import { profile, stats } from "../data/portfolioData";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = profile.roles[roleIndex];
    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1800;
    } else if (isDeleting && charIndex === 0) {
      delay = 350;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % profile.roles.length);
      } else {
        setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  const displayedRole = profile.roles[roleIndex].substring(0, charIndex);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-left">
            <div className="dev-status-pill">
              <span className="status-dot" />
              <span>{profile.status}</span>
            </div>

            <p className="welcome-text">
              <code>// Hello, World! I&apos;m</code>
            </p>

            <h1 className="main-title">
              {profile.firstName}{" "}
              <span className="gradient-text">{profile.lastName}</span>
            </h1>

            <h2 className="role-text">
              <span className="role-prefix">&gt;_</span>
              <span>{displayedRole}</span>
              <span className="cursor-blink">|</span>
            </h2>

            <p className="hero-description">{profile.heroBio}</p>

            <div className="hero-terminal" aria-label="Developer summary">
              <div className="terminal-dots">
                <span />
                <span />
                <span />
              </div>
              <code className="terminal-line">
                <span className="t-key">stack</span>: [
                <span className="t-str">&quot;Java&quot;</span>,{" "}
                <span className="t-str">&quot;React&quot;</span>,{" "}
                <span className="t-str">&quot;Kotlin&quot;</span>,{" "}
                <span className="t-str">&quot;SQL&quot;</span>] &nbsp;|&nbsp;{" "}
                <span className="t-key">base</span>:{" "}
                <span className="t-str">&quot;Sangli, IN&quot;</span>
              </code>
            </div>

            <div className="hero-buttons">
              <a href="#projects" className="btn custom-btn">
                <Rocket size={17} />
                <span>Explore Projects</span>
              </a>
              <a
                href={profile.resumePath}
                download="Sourav_Ghodake_Resume.pdf"
                className="btn custom-outline"
              >
                <Download size={17} />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="hero-socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                title="GitHub Profile"
                aria-label="GitHub"
              >
                <Github size={19} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                title="LinkedIn Profile"
                aria-label="LinkedIn"
              >
                <Linkedin size={19} />
              </a>
              <a
                href={profile.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn coding-btn"
                title="LeetCode Profile"
                aria-label="LeetCode"
              >
                <Code2 size={17} />
                <span>LeetCode</span>
              </a>
              <a
                href={profile.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn coding-btn"
                title="HackerRank Profile"
                aria-label="HackerRank"
              >
                <Terminal size={17} />
                <span>HackerRank</span>
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="profile-wrapper">
              <div className="profile-orbit" aria-hidden="true" />
              <div className="profile-image-box">
                <img
                  src={profile.photoPath}
                  alt={profile.name}
                  className="profile-image"
                />
              </div>
              <div className="floating-badge badge-top">
                <Coffee size={18} className="badge-icon" />
                <span>Java Full Stack</span>
              </div>
              <div className="floating-badge badge-bottom">
                <Code2 size={18} className="badge-icon" />
                <span>5+ Real Apps Shipped</span>
              </div>
            </div>
          </div>
        </div>

        <div className="stats-strip">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-item">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
