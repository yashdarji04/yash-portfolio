import React, { useEffect, useState } from 'react';
import { FaBuilding, FaMapMarkerAlt, FaCalendarAlt, FaCheckCircle, FaClock } from 'react-icons/fa';
import { getExperience } from '../../services/api';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import '../../styles/portfolio.css';

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

const getDurationLabel = (startDate, endDate, isCurrent) => {
  if (!startDate) return '';
  const start = new Date(startDate);
  const end = isCurrent || !endDate ? new Date() : new Date(endDate);
  const totalMonths = Math.max(
    1,
    (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  if (years > 0 && months > 0) return `${years} yr ${months} mo`;
  if (years > 0) return `${years} yr${years > 1 ? 's' : ''}`;
  return `${months} Month${months > 1 ? 's' : ''}`;
};

const FALLBACK_EXPERIENCE = [
  {
    _id: 'fe1',
    company: 'Oogam AI',
    position: 'AI/ML Engineer Intern',
    location: 'Ahmedabad, Gujarat',
    startDate: '2026-07-01',
    endDate: '2026-10-31',
    isCurrent: false,
    description:
      'Developed and improved AI/ML-based application features using Python, Machine Learning, and data preprocessing techniques. Preprocessed and cleaned datasets for model training including feature engineering and validation. Worked with Generative AI and LLM-based applications and integrated AI/ML models into web applications via REST APIs.',
    technologies: ['Python', 'Machine Learning', 'Generative AI', 'LLMs', 'Prompt Engineering', 'REST APIs'],
  },
  {
    _id: 'fe2',
    company: 'CoreXtrime',
    position: 'React.js Intern',
    location: 'Ahmedabad, Gujarat',
    startDate: '2025-12-01',
    endDate: '2026-06-30',
    isCurrent: false,
    description:
      'Developed and maintained responsive web applications using React.js, JavaScript, HTML5, and CSS3. Collaborated with senior developers to implement reusable UI components and improve overall user experience.',
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Git', 'GitHub'],
  },
];

const ExperienceSection = () => {
  const [experience, setExperience] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getExperience()
      .then((r) => {
        const rows = r.data?.data || [];
        setExperience(rows.length ? rows : FALLBACK_EXPERIENCE);
        setLoading(false);
      })
      .catch(() => {
        setExperience(FALLBACK_EXPERIENCE);
        setLoading(false);
      });
  }, []);

  return (
    <section className="pf-experience section" id="experience">
      <div className="container">
        <Reveal>
          <div className="section-heading">
            <div className="tag">Career Path</div>
            <h2>
              Work <span className="text-gradient">Experience</span>
            </h2>
            <p>My professional journey, industry contributions, and engineering milestones</p>
          </div>
        </Reveal>

        {loading ? (
          <div className="spinner" />
        ) : experience.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            No experience records found.
          </p>
        ) : (
          <div className="pf-timeline">
            {experience.map((exp, idx) => {
              const duration = getDurationLabel(exp.startDate, exp.endDate, exp.isCurrent);
              return (
                <div key={exp._id} className="pf-timeline-item">
                  <div className="pf-timeline-dot" />
                  <div className="pf-timeline-date">
                    <FaCalendarAlt />
                    <span>
                      {formatDate(exp.startDate)} — {exp.isCurrent ? 'Present' : formatDate(exp.endDate)}
                    </span>
                    {duration && (
                      <span className="pf-duration-pill">
                        <FaClock /> {duration}
                      </span>
                    )}
                  </div>

                  <SpotlightCard className="pf-timeline-card" delay={idx * 0.06}>
                    <div className="pf-timeline-head">
                      <h3>{exp.position}</h3>
                      {exp.isCurrent ? (
                        <span className="pf-status-pill current">
                          <FaCheckCircle /> Currently Working Here
                        </span>
                      ) : (
                        <span className="pf-status-pill past">
                          <FaCheckCircle /> Completed
                        </span>
                      )}
                    </div>

                    <div className="pf-timeline-meta">
                      <span>
                        <FaBuilding style={{ color: 'var(--primary-light)' }} />
                        <strong>{exp.company}</strong>
                      </span>
                      {exp.location && (
                        <span>
                          <FaMapMarkerAlt /> {exp.location}
                        </span>
                      )}
                    </div>

                    <p>{exp.description}</p>

                    {exp.technologies?.length > 0 && (
                      <div className="pf-project-tech" style={{ marginBottom: 0 }}>
                        {exp.technologies.map((t, j) => (
                          <span key={j} className="tech-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ExperienceSection;
