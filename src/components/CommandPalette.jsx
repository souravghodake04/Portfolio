import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Code2,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Palette,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { profile } from "../data/portfolioData";

export default function CommandPalette({
  isOpen,
  onClose,
  onChangeTheme,
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands = useMemo(
    () => [
      {
        id: "nav-about",
        group: "Navigate",
        label: "Go to About Me",
        icon: ArrowRight,
        action: () => {
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-skills",
        group: "Navigate",
        label: "Go to Skills & Tech Stack",
        icon: ArrowRight,
        action: () => {
          document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Go to Projects",
        icon: ArrowRight,
        action: () => {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Go to Experience",
        icon: ArrowRight,
        action: () => {
          document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-education",
        group: "Navigate",
        label: "Go to Education & Certifications",
        icon: ArrowRight,
        action: () => {
          document.getElementById("education")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Go to Contact",
        icon: ArrowRight,
        action: () => {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Download Resume (PDF)",
        icon: FileDown,
        action: () => {
          const a = document.createElement("a");
          a.href = profile.resumePath;
          a.download = "Sourav_Ghodake_Resume.pdf";
          a.click();
        },
      },
      {
        id: "act-email",
        group: "Actions",
        label: `Copy Email (${profile.email})`,
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(profile.email);
        },
      },
      {
        id: "act-github",
        group: "Profiles",
        label: "Open GitHub Profile",
        icon: Github,
        action: () => window.open(profile.github, "_blank", "noopener,noreferrer"),
      },
      {
        id: "act-linkedin",
        group: "Profiles",
        label: "Open LinkedIn Profile",
        icon: Linkedin,
        action: () => window.open(profile.linkedin, "_blank", "noopener,noreferrer"),
      },
      {
        id: "act-leetcode",
        group: "Profiles",
        label: "Open LeetCode Profile",
        icon: Code2,
        action: () => window.open(profile.leetcode, "_blank", "noopener,noreferrer"),
      },
      {
        id: "act-hackerrank",
        group: "Profiles",
        label: "Open HackerRank Profile",
        icon: Terminal,
        action: () => window.open(profile.hackerrank, "_blank", "noopener,noreferrer"),
      },
      {
        id: "theme-cyan",
        group: "Theme",
        label: "Switch Accent: Cyan",
        icon: Palette,
        action: () => onChangeTheme("cyan"),
      },
      {
        id: "theme-emerald",
        group: "Theme",
        label: "Switch Accent: Emerald",
        icon: Palette,
        action: () => onChangeTheme("emerald"),
      },
      {
        id: "theme-violet",
        group: "Theme",
        label: "Switch Accent: Violet",
        icon: Palette,
        action: () => onChangeTheme("violet"),
      },
    ],
    [onChangeTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="cmd-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Developer Command Palette"
    >
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search-row">
          <Search size={17} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search sections, profiles, themes..."
          />
          <button
            type="button"
            className="cmd-close-btn"
            onClick={onClose}
            aria-label="Close command palette"
          >
            <X size={16} />
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <p className="cmd-empty">No matching commands.</p>
          ) : (
            filtered.map((cmd, idx) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  className={`cmd-item ${idx === selectedIndex ? "active" : ""}`}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    cmd.action();
                    onClose();
                  }}
                >
                  <div className="cmd-item-left">
                    <Icon size={16} />
                    <span>{cmd.label}</span>
                  </div>
                  <span className="cmd-group-tag">{cmd.group}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> to navigate
          </span>
          <span>
            <kbd>Enter</kbd> to run
          </span>
          <span>
            <kbd>Esc</kbd> to close
          </span>
        </div>
      </div>
    </div>
  );
}
