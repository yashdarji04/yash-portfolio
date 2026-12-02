import React, { useEffect, useState } from 'react';
import { FaHeart } from 'react-icons/fa';
import { getSocialLinks } from '../../services/api';
import { getSocialIcon, getSafeHref } from './MotionPrimitives';
import '../../styles/portfolio.css';

const FALLBACK_SOCIALS = [
  { _id: 'fsoc1', platform: 'GitHub', url: 'https://github.com/yashdarji04' },
  { _id: 'fsoc2', platform: 'LinkedIn', url: 'https://www.linkedin.com/in/yash-darji-6327822a8/' },
];

const PublicFooter = () => {
  const [socials, setSocials] = useState([]);

  useEffect(() => {
    getSocialLinks()
      .then((r) => {
        const rows = r.data?.data || [];
        setSocials(rows.length ? rows : FALLBACK_SOCIALS);
      })
      .catch(() => setSocials(FALLBACK_SOCIALS));
  }, []);

  return (
    <footer className="pf-footer">
      <div className="container">
        <div className="pf-footer-grid">
          <div className="pf-footer-brand">
            <a href="/#home" className="pf-logo">
              <span className="pf-logo-mark">YD</span>
              <span>
                Yash Darji<span className="pf-logo-dot">.</span>
              </span>
            </a>
            <p>
              AI/ML Engineer &amp; Full-Stack Developer from Ahmedabad, Gujarat — building intelligent AI/LLM features and scalable MERN web applications.
            </p>
          </div>

          <div className="pf-footer-col">
            <h4>Navigation</h4>
            <ul className="pf-footer-links">
              <li><a href="/#home">Home</a></li>
              <li><a href="/#about">About</a></li>
              <li><a href="/#skills">Tech Stack</a></li>
              <li><a href="/#projects">Projects</a></li>
              <li><a href="/#experience">Experience</a></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </div>

          <div className="pf-footer-col">
            <h4>Connect</h4>
            <div className="pf-footer-socials">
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
          </div>
        </div>

        <div className="pf-footer-bottom">
          <span>
            © {new Date().getFullYear()} Yash Darji. All rights reserved.
          </span>
          <span>
            Built with <FaHeart style={{ color: '#ef4444', verticalAlign: 'middle', margin: '0 2px' }} /> using React &amp; Express
          </span>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
