import { useState } from "react";
import { Terminal } from "lucide-react";
import {
  certification,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "../data/portfolioData";

const quickCommands = [
  "whoami",
  "skills",
  "projects",
  "experience",
  "education",
  "contact",
  "clear",
];

function getCommandOutput(cmd) {
  switch (cmd) {
    case "help":
      return [
        "Available commands:",
        "  whoami      - Developer summary & location",
        "  skills      - Core languages, frameworks & tools",
        "  projects    - Shipped web, Android & Java apps",
        "  experience  - Current internship role",
        "  education   - Degrees & Java certification",
        "  contact     - Email, phone & profiles",
        "  clear       - Clear terminal history",
      ];
    case "whoami":
      return [
        `${profile.name} — Aspiring Java & Full-Stack Developer`,
        `Location: ${profile.location}`,
        `Status: ${profile.status}`,
      ];
    case "skills":
      return skillGroups.map(
        (group) => `${group.title}: ${group.items.join(", ")}`
      );
    case "projects":
      return projects.map(
        (p, i) => `${i + 1}. ${p.title} [${p.tech.join(" · ")}]`
      );
    case "experience":
      return experience.map(
        (e) => `${e.role} @ ${e.company} (${e.period})`
      );
    case "education":
      return [
        ...education.map((ed) => `${ed.degree} — ${ed.institution} (${ed.period})`),
        `Certification: ${certification.title} — ${certification.organization} (${certification.completed})`,
      ];
    case "contact":
      return [
        `Email:    ${profile.email}`,
        `Phone:    ${profile.phone}`,
        `GitHub:   ${profile.github}`,
        `LinkedIn: ${profile.linkedin}`,
        `LeetCode: ${profile.leetcode}`,
      ];
    default:
      return [
        `Command not found: "${cmd}". Type "help" or click a command above.`,
      ];
  }
}

export default function DevTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      cmd: "whoami",
      lines: getCommandOutput("whoami"),
    },
  ]);

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const lines = getCommandOutput(cmd);
    setHistory((prev) => [...prev, { cmd, lines }]);
    setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <section className="terminal-section">
      <div className="container">
        <div className="dev-terminal-card reveal">
          <div className="dev-terminal-header">
            <div className="terminal-dots">
              <span />
              <span />
              <span />
            </div>
            <div className="dev-terminal-title">
              <Terminal size={14} />
              <span>sourav@portfolio:~</span>
            </div>
            <span className="terminal-hint">Interactive CLI</span>
          </div>

          <div className="quick-cmd-bar">
            {quickCommands.map((cmd) => (
              <button
                key={cmd}
                type="button"
                className="quick-cmd-btn"
                onClick={() => runCommand(cmd)}
              >
                {cmd}
              </button>
            ))}
          </div>

          <div className="dev-terminal-body">
            {history.length === 0 ? (
              <p className="terminal-empty">
                Terminal cleared. Click a command above or type &quot;help&quot;.
              </p>
            ) : (
              history.map((entry, idx) => (
                <div key={`${entry.cmd}-${idx}`} className="terminal-entry">
                  <div className="terminal-prompt-line">
                    <span className="prompt-user">sourav@dev</span>:
                    <span className="prompt-path">~</span>${" "}
                    <span className="prompt-cmd">{entry.cmd}</span>
                  </div>
                  {entry.lines.map((line, lIdx) => (
                    <div key={lIdx} className="terminal-output-line">
                      {line}
                    </div>
                  ))}
                </div>
              ))
            )}

            <form onSubmit={handleSubmit} className="terminal-input-row">
              <label htmlFor="cli-input" className="terminal-prompt-line">
                <span className="prompt-user">sourav@dev</span>:
                <span className="prompt-path">~</span>$
              </label>
              <input
                id="cli-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Type a command (e.g. "skills", "projects", "help")...'
                autoComplete="off"
                spellCheck="false"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
