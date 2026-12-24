import { useEffect, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Globe,
  Maximize2,
  Search,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { projects } from "../data/portfolioData";

const filters = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Web Apps" },
  { id: "android", label: "Android" },
  { id: "java", label: "Java Backend" },
];

const bannerIcons = {
  smartphone: Smartphone,
  globe: Globe,
  zap: Zap,
};

function ProjectSlider({ images, title, badge, featured, onOpenLightbox }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused, images.length]);

  const goPrev = (e) => {
    e.stopPropagation();
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  const goNext = (e) => {
    e.stopPropagation();
    setCurrent((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      className="project-img-wrap slider-wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="slider-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${title} screenshot ${i + 1}`}
            className="project-img slider-img clickable-img"
            loading="lazy"
            onClick={() => onOpenLightbox(images, i, title)}
          />
        ))}
      </div>

      <div className="slider-top-badges">
        <span className="project-type-badge">{badge}</span>
        {featured && (
          <span className="featured-pill">
            <Sparkles size={12} /> Featured
          </span>
        )}
      </div>

      <button
        type="button"
        className="zoom-hint-btn"
        onClick={() => onOpenLightbox(images, current, title)}
        aria-label={`Zoom ${title} screenshot`}
        title="View Fullscreen"
      >
        <Maximize2 size={14} />
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            className="slider-arrow slider-prev"
            onClick={goPrev}
            aria-label="Previous screenshot"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="slider-arrow slider-next"
            onClick={goNext}
            aria-label="Next screenshot"
          >
            <ChevronRight size={18} />
          </button>
          <div className="slider-dots">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`slider-dot ${i === current ? "active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrent(i);
                }}
                aria-label={`View screenshot ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowRight" && lightbox.images.length > 1) {
        setLightbox((prev) => ({
          ...prev,
          index: (prev.index + 1) % prev.images.length,
        }));
      } else if (e.key === "ArrowLeft" && lightbox.images.length > 1) {
        setLightbox((prev) => ({
          ...prev,
          index:
            (prev.index - 1 + prev.images.length) % prev.images.length,
        }));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox]);

  const openLightbox = (images, index, title) => {
    setLightbox({ images, index, title });
  };

  const filteredProjects = projects.filter((p) => {
    const matchesCategory =
      activeFilter === "all" || p.category === activeFilter;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return matchesCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="section-space">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">03. FEATURED WORK</span>
          <h2 className="section-title">Projects Built &amp; Shipped</h2>
          <p className="section-subtitle">
            Selected web, Android, and Java applications built for real-world
            use. Filter by category, search by tech, or click any screenshot.
          </p>
        </div>

        <div className="projects-controls reveal">
          <div className="project-filters">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-btn ${activeFilter === f.id ? "active" : ""}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="project-search-box">
            <Search size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tech (e.g. Java, React, Kotlin)..."
              aria-label="Search projects by technology"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-projects">
            <p>No projects match &ldquo;{searchQuery}&rdquo;.</p>
            <button
              type="button"
              className="btn custom-outline btn-sm-custom"
              onClick={() => {
                setActiveFilter("all");
                setSearchQuery("");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project, idx) => {
              const BannerIcon = bannerIcons[project.icon] || Globe;

              return (
                <article key={project.id} className="project-card">
                  {project.images && project.images.length > 0 ? (
                    <ProjectSlider
                      images={project.images}
                      title={project.title}
                      badge={project.badge || "Web App"}
                      featured={idx < 2}
                      onOpenLightbox={openLightbox}
                    />
                  ) : project.image ? (
                    <div className="project-img-wrap">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="project-img clickable-img"
                        loading="lazy"
                        onClick={() =>
                          openLightbox([project.image], 0, project.title)
                        }
                      />
                      <span className="project-type-badge img-badge">
                        Java Full Stack
                      </span>
                      <button
                        type="button"
                        className="zoom-hint-btn"
                        onClick={() =>
                          openLightbox([project.image], 0, project.title)
                        }
                        aria-label={`Zoom ${project.title} screenshot`}
                        title="View Fullscreen"
                      >
                        <Maximize2 size={14} />
                      </button>
                    </div>
                  ) : (
                    <div className={`project-banner ${project.bannerClass}`}>
                      <div className="banner-overlay">
                        <div className="banner-top-row">
                          <span className="project-type-badge">
                            {project.badge}
                          </span>
                          {idx < 2 && (
                            <span className="featured-pill">
                              <Sparkles size={12} /> Featured
                            </span>
                          )}
                        </div>
                        <BannerIcon size={52} className="banner-icon" />
                      </div>
                    </div>
                  )}

                  <div className="project-content">
                    <div className="project-title-row">
                      <span className="project-num">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <h3>{project.title}</h3>
                    </div>
                    <p className="project-summary">{project.summary}</p>
                    <ul className="project-highlights">
                      {project.highlights.map((point) => (
                        <li key={point.lead}>
                          <Check size={14} className="highlight-check" />
                          <span>
                            <strong className="highlight-lead">
                              {point.lead}
                            </strong>{" "}
                            {point.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="tech-pills">
                      {project.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>

                    {(project.liveUrl || project.githubUrl) && (
                      <div className="project-actions">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn custom-btn btn-sm-custom"
                          >
                            <span className="live-dot" aria-hidden="true" />
                            <span>Live Demo</span>
                            <ExternalLink size={14} />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn custom-outline btn-sm-custom"
                          >
                            <Github size={15} />
                            <span>Source Code</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {lightbox && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-header">
              <span>
                {lightbox.title}
                {lightbox.images.length > 1 &&
                  ` (${lightbox.index + 1} / ${lightbox.images.length})`}
              </span>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
              >
                <X size={20} />
              </button>
            </div>
            <div className="lightbox-img-frame">
              <img
                src={lightbox.images[lightbox.index]}
                alt={`${lightbox.title} preview`}
              />
              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-nav prev"
                    onClick={() =>
                      setLightbox((prev) => ({
                        ...prev,
                        index:
                          (prev.index - 1 + prev.images.length) %
                          prev.images.length,
                      }))
                    }
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    className="lightbox-nav next"
                    onClick={() =>
                      setLightbox((prev) => ({
                        ...prev,
                        index: (prev.index + 1) % prev.images.length,
                      }))
                    }
                    aria-label="Next image"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
