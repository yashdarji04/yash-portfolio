import React, { useEffect, useState } from 'react';
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaUserCheck,
  FaDownload,
  FaPaperPlane,
  FaCode,
  FaBriefcase,
  FaGraduationCap,
  FaLaptopCode,
  FaLayerGroup,
} from 'react-icons/fa';
import { getProfile, getActiveResume } from '../../services/api';
import { Reveal, SpotlightCard, HoverEffectGrid, getMediaUrl } from './MotionPrimitives';
import '../../styles/portfolio.css';

const GTKM_CARDS = [
  {
    title: 'Projects Showcase',
    description:
      'Explore full-stack MERN applications like FarmBazar, Hospital Management System, and responsive web builds.',
    href: '#projects',
    icon: <FaLaptopCode />,
  },
  {
    title: 'Technical Skillset',
    description:
      'AI/ML, Generative AI, LLMs, NumPy/Pandas/Scikit-learn, React.js, Node.js, Express.js, MongoDB, and MySQL.',
    href: '#skills',
    icon: <FaLayerGroup />,
  },
  {
    title: 'Work Experience',
    description:
      'AI/ML Engineer Intern at Oogam AI and React.js Intern at CoreXtrime building production features.',
    href: '#experience',
    icon: <FaBriefcase />,
  },
  {
    title: 'Education',
    description:
      'Currently pursuing MCA at Indus University, Ahmedabad, following BCA (CGPA 8.00 / 10.00).',
    href: '#education',
    icon: <FaGraduationCap />,
  },
  {
    title: 'Specialized Services',
    description:
      'AI/LLM feature integration, end-to-end MERN development, REST APIs, and responsive UI engineering.',
    href: '#services',
    icon: <FaCode />,
  },
  {
    title: 'Get In Touch',
    description:
      'Open to AI/ML Engineer, Full-Stack Developer, and Front-End roles. Let us build something impactful.',
    href: '#contact',
    icon: <FaPaperPlane />,
  },
];

const AboutSection = () => {
  const [profile, setProfile] = useState(null);
  const [activeResume, setActiveResume] = useState(null);

  useEffect(() => {
    getProfile().then((r) => setProfile(r.data.data)).catch(() => {});
    getActiveResume().then((r) => setActiveResume(r.data.data)).catch(() => {});
  }, []);

  const resumeLink = activeResume?.fileUrl || profile?.resumeUrl;

  return (
    <section className="pf-about section" id="about">
      <div className="container">
        <Reveal>
          <div className="section-heading">
            <div className="tag">About Me</div>
            <h2>
              Know Who <span className="text-gradient">I Am</span>
            </h2>
            <p>
              Combining AI/ML engineering and full-stack MERN development to ship reliable digital products
            </p>
          </div>
        </Reveal>

        {/* Bento Profile + Bio */}
        <div className="pf-about-bento">
          <SpotlightCard className="pf-about-photo-card">
            {profile?.profileImage ? (
              <img
                src={getMediaUrl(profile.profileImage)}
                alt={profile?.name || 'Yash Darji'}
                className="pf-about-img"
              />
            ) : (
              <div
                className="pf-about-img"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--gradient-soft)',
                  fontSize: '4.5rem',
                }}
              >
                👨‍💻
              </div>
            )}

            <div className="pf-about-photo-meta">
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  {profile?.name || 'Yash Darji'}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {profile?.title || 'AI/ML Engineer & Full-Stack Developer'}
                </div>
              </div>
              <span className="pf-avail-badge">
                <span className="dot" />
                {profile?.availability || 'Open to Work'}
              </span>
            </div>
          </SpotlightCard>

          <SpotlightCard className="pf-about-bio-card" delay={0.08}>
            <div>
              <h3>
                Hi, I&apos;m <span className="text-gradient">{profile?.name || 'Yash Darji'}</span>
              </h3>
              <p>
                {profile?.about ||
                  'AI/ML Engineer and Full-Stack Developer with practical internship experience in Artificial Intelligence, Machine Learning, Generative AI, LLM-based applications, Python, and web development. Currently pursuing MCA at Indus University, Ahmedabad.'}
              </p>

              <div className="pf-about-info-grid">
                <div className="pf-about-info-tile">
                  <div className="pf-about-info-icon">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <div className="label">Location</div>
                    <div className="value">{profile?.location || 'Ahmedabad, Gujarat'}</div>
                  </div>
                </div>

                <div className="pf-about-info-tile">
                  <div className="pf-about-info-icon">
                    <FaEnvelope />
                  </div>
                  <div>
                    <div className="label">Email</div>
                    <div className="value">{profile?.email || 'yashdarji7013@gmail.com'}</div>
                  </div>
                </div>

                <div className="pf-about-info-tile">
                  <div className="pf-about-info-icon">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <div className="label">Phone</div>
                    <div className="value">{profile?.phone || '+91 8490028538'}</div>
                  </div>
                </div>

                <div className="pf-about-info-tile">
                  <div className="pf-about-info-icon">
                    <FaUserCheck />
                  </div>
                  <div>
                    <div className="label">Availability</div>
                    <div className="value">{profile?.availability || 'Open to Work'}</div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <a href="#contact" className="btn btn-primary">
                <FaPaperPlane /> Hire Me
              </a>
              {resumeLink && (
                <a
                  href={getMediaUrl(resumeLink)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  <FaDownload /> Download Resume
                </a>
              )}
            </div>
          </SpotlightCard>
        </div>

        {/* Get To Know Me Grid (Sohail Koutari CardHoverEffect) */}
        <Reveal delay={0.1}>
          <div className="pf-gtkm-heading">
            <h3>Get to know me</h3>
            <span>Quick Navigation · 06 Sections</span>
          </div>
        </Reveal>

        <HoverEffectGrid items={GTKM_CARDS} />
      </div>
    </section>
  );
};

export default AboutSection;
