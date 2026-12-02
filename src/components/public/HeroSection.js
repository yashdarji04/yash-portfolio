import React, { useEffect, useRef, useState } from 'react';
import Typewriter from 'typewriter-effect';
import {
  FaRocket,
  FaPaperPlane,
  FaDownload,
  FaBriefcase,
  FaCheckCircle,
  FaTerminal,
  FaLaptopCode,
  FaExternalLinkAlt,
} from 'react-icons/fa';
import { getProfile, getSocialLinks, getProjects, getActiveResume } from '../../services/api';
import {
  SpotlightBeam,
  FlipWords,
  TextGenerateEffect,
  useParallaxProgress,
  getSocialIcon,
  getMediaUrl,
  getSafeHref,
} from './MotionPrimitives';
import '../../styles/portfolio.css';

const FALLBACK_HERO_PROJECTS = [
  {
    _id: 'hp1',
    title: 'FarmBazar',
    category: 'Full-Stack',
    demoUrl: 'https://farm-bazar.vercel.app/',
  },
  {
    _id: 'hp2',
    title: 'Hospital Management System (HMS)',
    category: 'Web',
    demoUrl: 'https://hms-chi-seven.vercel.app/',
  },
  {
    _id: 'hp3',
    title: 'Fast & Fresh — Food Ordering System',
    category: 'Web',
    demoUrl: 'https://fast-and-fresh-nu.vercel.app/',
  },
];

const FALLBACK_SOCIALS = [
  { _id: 'hs1', platform: 'GitHub', url: 'https://github.com/yashdarji04' },
  { _id: 'hs2', platform: 'LinkedIn', url: 'https://www.linkedin.com/in/yash-darji-6327822a8/' },
];

const HeroSection = () => {
  const [profile, setProfile] = useState(null);
  const [socials, setSocials] = useState([]);
  const [projects, setProjects] = useState([]);
  const [activeResume, setActiveResume] = useState(null);
  const heroRef = useRef(null);
  const progress = useParallaxProgress(heroRef);

  useEffect(() => {
    getProfile().then((r) => setProfile(r.data.data)).catch(() => {});
    getSocialLinks()
      .then((r) => {
        const rows = r.data?.data || [];
        setSocials(rows.length ? rows : FALLBACK_SOCIALS);
      })
      .catch(() => setSocials(FALLBACK_SOCIALS));
    getProjects().then((r) => setProjects(r.data.data || [])).catch(() => {});
    getActiveResume().then((r) => setActiveResume(r.data.data)).catch(() => {});
  }, []);

  const name = profile?.name || 'Yash Darji';
  const title = profile?.title || 'AI/ML Engineer & Full-Stack Developer';
  const titles = profile?.titles?.length
    ? profile.titles
    : ['AI/ML Engineer', 'Full-Stack Developer', 'GenAI & LLM Developer', 'MERN Stack Developer'];

  const flipWords = [
    name,
    title,
    'GenAI & LLM Builder',
    'MERN Stack Developer',
    'Problem Solver',
    'Code Enthusiast',
  ];

  const bioText =
    profile?.bio ||
    'AI/ML Engineer and Full-Stack Developer with practical internship experience in Artificial Intelligence, Machine Learning, Generative AI, LLM-based applications, Python, and MERN stack web development.';

  const resumeLink = activeResume?.fileUrl || profile?.resumeUrl;

  const displayProjects = projects.length > 0 ? projects : FALLBACK_HERO_PROJECTS;
  // Build two rich rows for the 3D parallax stage (inspired by Sohail Koutari HeroParallax)
  const rowItems =
    displayProjects.length >= 4
      ? displayProjects
      : [...displayProjects, ...displayProjects];
  const firstRow = rowItems.slice(0, 4);
  const secondRow = [...rowItems].reverse().slice(0, 4);

  // Scroll-driven 3D transforms (flatten smoothly as user scrolls down)
  const tiltPhase = Math.min(1, progress / 0.38);
  const rotateX = 14 * (1 - tiltPhase);
  const rotateZ = 10 * (1 - tiltPhase);
  const translateY = -60 + 70 * tiltPhase;
  const stageOpacity = 0.42 + 0.58 * tiltPhase;
  const translateX = Math.round(progress * 260);
  const translateXReverse = Math.round(-progress * 260);

  return (
    <section ref={heroRef} className="pf-hero" id="home">
      <div className="pf-hero-grid-bg bg-grid-pattern" />
      <SpotlightBeam />

      <div className="container">
        <div className="pf-hero-layout">
          <div className="animate-fadeInUp">
            <div className="pf-hero-badge">
              <span className="dot" />
              <span>{profile?.availability || 'Open to Work'}</span>
            </div>

            <h1 className="pf-hero-title">
              Hey! I&apos;m <br />
              <FlipWords words={flipWords} duration={2400} className="pf-hero-flip" />
            </h1>

            <div className="pf-hero-typewriter">
              <FaTerminal style={{ fontSize: '0.82rem' }} />
              <Typewriter
                options={{
                  strings: titles,
                  autoStart: true,
                  loop: true,
                  deleteSpeed: 30,
                  delay: 55,
                }}
              />
            </div>

            <TextGenerateEffect words={bioText} className="pf-hero-desc" />

            <div className="pf-hero-actions">
              <a href="#projects" className="btn btn-primary btn-shimmer">
                <FaRocket /> Explore Projects
              </a>
              <a href="#contact" className="btn btn-outline btn-shimmer">
                <FaPaperPlane /> Hire Me
              </a>
              {resumeLink && (
                <a
                  href={getMediaUrl(resumeLink)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  <FaDownload /> Resume
                </a>
              )}
            </div>

            {socials.length > 0 && (
              <div className="pf-hero-socials">
                {socials.map((s) => (
                  <a
                    key={s._id}
                    href={getSafeHref(s.url)}
                    target="_blank"
                    rel="noreferrer"
                    className="pf-social-pill"
                    title={s.platform}
                    aria-label={s.platform}
                  >
                    {getSocialIcon(s.platform)}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Right Identity Frame */}
          <div className="pf-hero-visual animate-fadeInUp" style={{ animationDelay: '0.12s' }}>
            <div className="pf-profile-frame">
              <div className="pf-profile-frame-bar">
                <div className="pf-mac-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="pf-profile-frame-tag">yash-darji.dev</span>
              </div>

              <div className="pf-hero-avatar-box">
                {profile?.profileImage ? (
                  <img
                    src={getMediaUrl(profile.profileImage)}
                    alt={name}
                    className="pf-hero-img"
                  />
                ) : (
                  <div
                    className="pf-hero-img"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      fontSize: '4rem',
                      color: 'var(--primary-light)',
                    }}
                  >
                    <span>👨‍💻</span>
                    <span
                      style={{
                        fontSize: '0.85rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {profile?.location || 'Ahmedabad, Gujarat'}
                    </span>
                  </div>
                )}
              </div>

              <div className="pf-hero-metrics">
                <div className="pf-hero-metric-box">
                  <div className="pf-hero-metric-icon">
                    <FaBriefcase />
                  </div>
                  <div>
                    <div className="pf-hero-metric-num">{profile?.yearsOfExperience || '1+'}</div>
                    <div className="pf-hero-metric-label">Years Exp</div>
                  </div>
                </div>

                <div className="pf-hero-metric-box">
                  <div className="pf-hero-metric-icon">
                    <FaCheckCircle />
                  </div>
                  <div>
                    <div className="pf-hero-metric-num">{profile?.projectsCompleted || '10+'}</div>
                    <div className="pf-hero-metric-label">Projects Built</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Scroll-Driven Perspective Showcase (Sohail Koutari HeroParallax) */}
      <div className="pf-parallax-section">
        <div
          className="pf-parallax-stage"
          style={{
            transform: `translate3d(0, ${translateY}px, 0) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg)`,
            opacity: stageOpacity,
          }}
        >
          <div
            className="pf-parallax-row"
            style={{ transform: `translate3d(${translateX}px, 0, 0)` }}
          >
            {firstRow.map((proj, idx) => (
              <a
                key={`r1-${proj._id}-${idx}`}
                href={getSafeHref(proj.demoUrl, '#projects')}
                target={proj.demoUrl && getSafeHref(proj.demoUrl, '') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="pf-parallax-card"
              >
                <div className="pf-parallax-thumb">
                  {proj.image ? (
                    <img src={getMediaUrl(proj.image)} alt={proj.title} />
                  ) : proj.demoUrl && getSafeHref(proj.demoUrl, '') ? (
                    <div className="pf-live-preview-link">
                      <iframe
                        src={getSafeHref(proj.demoUrl)}
                        title={`${proj.title} Preview`}
                        className="pf-live-iframe pf-parallax-iframe"
                        loading="lazy"
                        tabIndex={-1}
                      />
                    </div>
                  ) : (
                    <FaLaptopCode />
                  )}
                </div>
                <div className="pf-parallax-hover">
                  <div>
                    <span className="pf-parallax-cat">{proj.category || 'Web'}</span>
                    <h3>{proj.title}</h3>
                  </div>
                  {proj.demoUrl && (
                    <span className="pf-live-overlay-pill">
                      <FaExternalLinkAlt style={{ fontSize: '0.68rem' }} /> Live
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>

          <div
            className="pf-parallax-row pf-parallax-row-reverse"
            style={{ transform: `translate3d(${translateXReverse}px, 0, 0)` }}
          >
            {secondRow.map((proj, idx) => (
              <a
                key={`r2-${proj._id}-${idx}`}
                href={getSafeHref(proj.demoUrl, '#projects')}
                target={proj.demoUrl && getSafeHref(proj.demoUrl, '') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="pf-parallax-card"
              >
                <div className="pf-parallax-thumb">
                  {proj.image ? (
                    <img src={getMediaUrl(proj.image)} alt={proj.title} />
                  ) : proj.demoUrl && getSafeHref(proj.demoUrl, '') ? (
                    <div className="pf-live-preview-link">
                      <iframe
                        src={getSafeHref(proj.demoUrl)}
                        title={`${proj.title} Preview`}
                        className="pf-live-iframe pf-parallax-iframe"
                        loading="lazy"
                        tabIndex={-1}
                      />
                    </div>
                  ) : (
                    <FaLaptopCode />
                  )}
                </div>
                <div className="pf-parallax-hover">
                  <div>
                    <span className="pf-parallax-cat">{proj.category || 'Web'}</span>
                    <h3>{proj.title}</h3>
                  </div>
                  {proj.demoUrl && (
                    <span className="pf-live-overlay-pill">
                      <FaExternalLinkAlt style={{ fontSize: '0.68rem' }} /> Live
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
