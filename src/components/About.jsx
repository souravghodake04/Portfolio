import { useState } from "react";
import { Check, Copy, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { engineeringHighlights } from "../data/portfolioData";

const highlightIcons = {
  layers: Layers,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

const developerCodeText = `public class Developer {
  String name = "Sourav Ghodake";
  String role = "Java & Web Developer";
  String location = "Sangli, Maharashtra";

  String[] focus = {
    "Clean Architecture",
    "Database-Driven Apps",
    "Problem Solving (DSA)"
  };
}`;

export default function About() {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(developerCodeText);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  return (
    <section id="about" className="section-space">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">01. ABOUT ME</span>
          <h2 className="section-title">Code With Purpose. Build For Users.</h2>
        </div>

        <div className="about-grid">
          <div className="about-box reveal">
            <p className="about-lead">
              &ldquo;Clean code, thoughtful design, and software built to solve
              real problems.&rdquo;
            </p>
            <p>
              I&apos;m <strong>Sourav Ghodake</strong>, an{" "}
              <strong>MCA student</strong> and aspiring{" "}
              <strong>Java Developer</strong> with hands-on experience in{" "}
              <strong>Core Java, JDBC, Servlets, JSP, SQL</strong>, and{" "}
              <strong>ReactJS</strong>.
            </p>
            <p style={{ marginBottom: 0 }}>
              From offline-first Android billing apps to cloud-synced web
              platforms, I focus on writing maintainable code, building smooth
              interfaces, and sharpening my problem-solving skills every day.
            </p>
          </div>

          <div className="code-card reveal">
            <div className="code-card-header">
              <div className="terminal-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="file-name">Developer.java</span>
              <button
                type="button"
                className="copy-code-btn"
                onClick={handleCopyCode}
                aria-label="Copy Developer.java code"
              >
                {copiedCode ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedCode ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <pre className="code-snippet">
              <code>
                <span className="kw">public class</span>{" "}
                <span className="cls">Developer</span> {"{\n"}
                {"  "}
                <span className="kw">String</span> name ={" "}
                <span className="str">&quot;Sourav Ghodake&quot;</span>;{"\n"}
                {"  "}
                <span className="kw">String</span> role ={" "}
                <span className="str">&quot;Java &amp; Web Developer&quot;</span>
                ;{"\n"}
                {"  "}
                <span className="kw">String</span> location ={" "}
                <span className="str">&quot;Sangli, Maharashtra&quot;</span>;
                {"\n\n"}
                {"  "}
                <span className="kw">String[]</span> focus = {"{\n"}
                {"    "}
                <span className="str">&quot;Clean Architecture&quot;</span>,
                {"\n"}
                {"    "}
                <span className="str">&quot;Database-Driven Apps&quot;</span>,
                {"\n"}
                {"    "}
                <span className="str">&quot;Problem Solving (DSA)&quot;</span>
                {"\n"}
                {"  }"};{"\n"}
                {"}"}
              </code>
            </pre>
          </div>
        </div>

        <div className="highlights-grid">
          {engineeringHighlights.map((item) => {
            const Icon = highlightIcons[item.icon] || Layers;
            return (
              <div key={item.title} className="highlight-card reveal">
                <div className="highlight-icon">
                  <Icon size={20} />
                </div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
