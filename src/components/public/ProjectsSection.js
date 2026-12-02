import React, { useEffect, useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaStar, FaLaptopCode } from 'react-icons/fa';
import { getProjects } from '../../services/api';
import { Reveal, SpotlightCard, getMediaUrl, getSafeHref } from './MotionPrimitives';
import '../../styles/portfolio.css';

const FALLBACK_PROJECTS = [
  {
    _id: 'fp1',
    title: 'FarmBazar',
    description:
      'Full-stack marketplace connecting farmers directly with customers. Features role-based JWT authentication, inventory, cart, orders, Socket.IO real-time updates, and Cloudinary uploads.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Socket.IO', 'Cloudinary'],
    githubUrl: 'https://github.com/yashdarji04',
    demoUrl: 'https://farm-bazar.vercel.app/',
    featured: true,
    category: 'Full-Stack',
  },
  {
    _id: 'fp2',
    title: 'Hospital Management System (HMS)',
    description:
      'Web-based HMS to manage patient records, doctor schedules, and appointments with PHP, MySQL CRUD operations, and role-based access control.',
    technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/yashdarji04',
    demoUrl: 'https://hms-chi-seven.vercel.app/',
    featured: true,
    category: 'Web',
  },
  {
    _id: 'fp3',
    title: 'Fast & Fresh — Food Ordering System',
    description:
      'Responsive front-end food ordering application with category browsing, search, and dynamic JavaScript cart management.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/yashdarji04',
    demoUrl: 'https://fast-and-fresh-nu.vercel.app/',
    featured: true,
    category: 'Web',
  },
];

const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects()
      .then((r) => {
        const rows = r.data?.data || [];
        setProjects(rows.length ? rows : FALLBACK_PROJECTS);
        setLoading(false);
      })
      .catch(() => {
        setProjects(FALLBACK_PROJECTS);
        setLoading(false);
      });
  }, []);

  const categories = ['All', 'Featured', ...new Set(projects.map((p) => p.category).filter(Boolean))];
  const filtered =
    filter === 'All'
      ? projects
      : filter === 'Featured'
      ? projects.filter((p) => p.featured)
      : projects.filter((p) => p.category === filter);

  return (
    <section className="pf-projects section" id="projects">
      <div className="container">
        <Reveal>
          <div className="section-heading">
            <div className="tag">Selected Work</div>
            <h2>
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p>Real-world web applications and creative builds engineered with modern technologies</p>
          </div>
        </Reveal>

        <div className="pf-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`pf-filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="spinner" />
        ) : (
          <div className="pf-projects-grid">
            {filtered.length === 0 ? (
              <div
                style={{
                  gridColumn: '1/-1',
                  textAlign: 'center',
                  padding: '3.5rem',
                  color: 'var(--text-muted)',
                }}
              >
                No projects found in this category.
              </div>
            ) : (
              filtered.map((project, idx) => (
                <SpotlightCard key={project._id} className="pf-mac-card" delay={Math.min(idx * 0.05, 0.25)}>
                  <div className="pf-mac-chrome">
                    <div className="pf-mac-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="pf-mac-chrome-right">
                      {project.demoUrl && (
                        <span className="pf-live-badge">
                          <span className="dot" /> Live
                        </span>
                      )}
                      {project.featured && (
                        <span className="pf-featured-badge">
                          <FaStar /> Featured
                        </span>
                      )}
                      {project.category && <span className="pf-cat-pill">{project.category}</span>}
                    </div>
                  </div>

                  <div className="pf-project-img-wrap">
                    {project.image ? (
                      <img
                        src={getMediaUrl(project.image)}
                        alt={project.title}
                        className="pf-project-img"
                      />
                    ) : project.demoUrl && getSafeHref(project.demoUrl, '') ? (
                      <a
                        href={getSafeHref(project.demoUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="pf-live-preview-link"
                        title={`Open ${project.title} live site`}
                      >
                        <iframe
                          src={getSafeHref(project.demoUrl)}
                          title={`${project.title} Live Preview`}
                          className="pf-live-iframe"
                          loading="lazy"
                          tabIndex={-1}
                        />
                        <div className="pf-live-overlay">
                          <span className="pf-live-overlay-pill">
                            {project.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                          </span>
                          <span className="pf-live-overlay-pill">
                            <FaExternalLinkAlt style={{ fontSize: '0.65rem' }} /> Open
                          </span>
                        </div>
                      </a>
                    ) : (
                      <div className="pf-project-img-placeholder">
                        <FaLaptopCode />
                      </div>
                    )}
                  </div>

                  <div className="pf-project-body">
                    <h3 className="pf-project-title">{project.title}</h3>
                    <p className="pf-project-desc">{project.description}</p>
                    <div className="pf-project-tech">
                      {(project.technologies || []).map((tech, j) => (
                        <span key={j} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="pf-project-actions">
                      {project.githubUrl && getSafeHref(project.githubUrl, '') && (
                        <a
                          href={getSafeHref(project.githubUrl)}
                          target="_blank"
                          rel="noreferrer"
                          className="pf-project-btn"
                        >
                          <FaGithub /> Code
                        </a>
                      )}
                      {project.demoUrl && getSafeHref(project.demoUrl, '') && (
                        <a
                          href={getSafeHref(project.demoUrl)}
                          target="_blank"
                          rel="noreferrer"
                          className="pf-project-btn primary"
                        >
                          <FaExternalLinkAlt /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
