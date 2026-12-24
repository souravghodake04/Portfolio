import { Building2, Calendar, Check } from "lucide-react";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="section-space">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">04. EXPERIENCE</span>
          <h2 className="section-title">Where I&apos;ve Worked</h2>
        </div>

        <div className="experience-wrapper">
          {experience.map((exp) => (
            <div key={exp.role} className="experience-card reveal">
              <div className="exp-badge">
                <span className="status-dot" />
                <span>{exp.badge}</span>
              </div>
              <div className="exp-top">
                <div>
                  <h3>{exp.role}</h3>
                  <p className="exp-company">
                    <Building2 size={16} />
                    <span>{exp.company}</span>
                  </p>
                </div>
                <span className="exp-date">
                  <Calendar size={14} />
                  <span>{exp.period}</span>
                </span>
              </div>
              <p className="exp-desc">{exp.description}</p>
              {exp.points && (
                <ul className="project-highlights exp-points">
                  {exp.points.map((pt) => (
                    <li key={pt}>
                      <Check size={14} className="highlight-check" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
