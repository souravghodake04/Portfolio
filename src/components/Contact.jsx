import { useState } from "react";
import {
  CheckCircle2,
  Code2,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Terminal,
} from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSentNotice(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSentNotice(false), 3500);
  };

  return (
    <>
      <section id="contact" className="section-space">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">06. GET IN TOUCH</span>
            <h2 className="section-title">Let&apos;s Build Something Together</h2>
          </div>

          <div className="contact-box reveal">
            <p className="contact-lead">
              Open to Java and Full-Stack Developer opportunities. Send a
              message below or connect directly.
            </p>

            <div className="contact-grid">
              <a href={`mailto:${profile.email}`} className="contact-pill">
                <Mail size={16} />
                <span>{profile.email}</span>
              </a>
              <a href={`tel:${profile.phone}`} className="contact-pill">
                <Phone size={16} />
                <span>{profile.phone}</span>
              </a>
              <div className="contact-pill">
                <MapPin size={16} />
                <span>{profile.location}</span>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
              <textarea
                rows={4}
                required
                placeholder="Tell me about the role or project..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              />
              <div className="contact-cta-row">
                <button type="submit" className="btn custom-btn">
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
                <button
                  type="button"
                  className="btn custom-outline"
                  onClick={handleCopyEmail}
                >
                  <Copy size={16} />
                  <span>Copy Email</span>
                </button>
                <a
                  href={profile.resumePath}
                  download="Sourav_Ghodake_Resume.pdf"
                  className="btn custom-outline"
                >
                  <FileText size={16} />
                  <span>Download Resume</span>
                </a>
              </div>
              {sentNotice && (
                <p className="form-sent-note">
                  <CheckCircle2 size={15} />
                  <span>Opening Gmail draft with your message!</span>
                </p>
              )}
            </form>

            <div className="social-icons">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={profile.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                title="LeetCode"
              >
                <Code2 size={20} />
              </a>
              <a
                href={profile.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HackerRank"
                title="HackerRank"
              >
                <Terminal size={20} />
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gmail"
                title="Send Email via Gmail"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-bot"
        aria-label="Contact Sourav via Gmail"
      >
        <div className="bot-tooltip">Hire / Message Me</div>
        <Send size={20} />
      </a>

      <div
        className={`copy-toast ${copied ? "show" : ""}`}
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 size={16} />
        <span>Email copied to clipboard!</span>
      </div>
    </>
  );
}
