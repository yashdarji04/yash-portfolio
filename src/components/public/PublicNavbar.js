import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BsSunFill, BsMoonStarsFill } from 'react-icons/bs';
import { FaArrowRight } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import '../../styles/portfolio.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Contact', to: '/#contact' },
];

const PublicNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <>
      <header className={`pf-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <Link to="/" className="pf-logo">
            <span className="pf-logo-mark">YD</span>
            <span>
              Yash Darji<span className="pf-logo-dot">.</span>
            </span>
          </Link>

          <ul className="pf-nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <a
                  href={link.to}
                  className={location.pathname === link.to ? 'active' : ''}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="pf-nav-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme mode"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <BsSunFill /> : <BsMoonStarsFill />}
            </button>

            <a href="/#contact" className="btn btn-primary pf-nav-cta">
              Hire Me <FaArrowRight style={{ fontSize: '0.72rem' }} />
            </a>

            <button
              className={`pf-hamburger ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen((p) => !p)}
              aria-label="Toggle mobile menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`pf-mobile-menu ${menuOpen ? 'open' : ''}`}>
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <a
                href={link.to}
                onClick={() => setMenuOpen(false)}
                className={location.pathname === link.to ? 'active' : ''}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li style={{ marginTop: '0.5rem', paddingTop: '0.65rem', borderTop: '1px solid var(--border)' }}>
            <a
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              Hire Me <FaArrowRight style={{ fontSize: '0.75rem' }} />
            </a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default PublicNavbar;
