import { Code2, Cpu, Database, Layers, Server, Wrench } from "lucide-react";
import { skillGroups } from "../data/portfolioData";

const iconMap = {
  code: Code2,
  server: Server,
  layers: Layers,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="section-space">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">02. TECH ARSENAL</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            Core technologies I use to design, build, and ship reliable
            software.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = iconMap[group.icon] || Code2;
            return (
              <div key={group.title} className="skill-group-card reveal">
                <div className="skill-group-header">
                  <div className="skill-icon-wrap">
                    <Icon size={20} />
                  </div>
                  <div className="skill-title-wrap">
                    <h4>{group.title}</h4>
                    <span className="skill-count">
                      {group.items.length} tools
                    </span>
                  </div>
                </div>
                <div className="skill-pills">
                  {group.items.map((item) => (
                    <span key={item}>
                      <i className="skill-dot" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
