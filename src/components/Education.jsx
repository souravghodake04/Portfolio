import { Award, CalendarCheck } from "lucide-react";
import { certification, education } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="section-space">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">05. CREDENTIALS</span>
          <h2 className="section-title">Education &amp; Certifications</h2>
        </div>

        <div className="education-grid">
          <div className="timeline-wrapper">
            {education.map((item) => (
              <div key={item.degree} className="timeline-box reveal">
                <div className="timeline-meta">
                  <span className="timeline-date">{item.period}</span>
                  <span
                    className={`timeline-badge ${
                      item.badgeType === "score" ? "score" : ""
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
                <h4>{item.degree}</h4>
                <p>{item.institution}</p>
              </div>
            ))}
          </div>

          <div className="cert-card reveal">
            <div className="cert-icon">
              <Award size={26} />
            </div>
            <span className="cert-label">{certification.label}</span>
            <h4>{certification.title}</h4>
            <p className="cert-org">{certification.organization}</p>
            <p className="cert-date">
              <CalendarCheck size={15} />
              <span>{certification.completed}</span>
            </p>
            <hr className="cert-divider" />
            <p className="cert-desc">{certification.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
