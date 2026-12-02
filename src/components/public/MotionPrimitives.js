import React, { useEffect, useRef, useState } from 'react';
import {
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaFacebookF,
  FaGlobe,
  FaArrowUp,
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

/**
 * Resolve relative upload paths from backend into full URLs.
 */
export const getMediaUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  if (path.startsWith('/')) return `${API_BASE_URL}${path}`;
  return '';
};

/**
 * Validate external/anchor URLs to prevent javascript: / data: XSS injection.
 */
export const getSafeHref = (url, fallback = '#') => {
  if (typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#')
  ) {
    return trimmed;
  }
  return fallback;
};

/**
 * Shared social platform icon resolver.
 */
export const getSocialIcon = (platform = '') => {
  const p = platform.toLowerCase();
  if (p.includes('github')) return <FaGithub />;
  if (p.includes('linkedin')) return <FaLinkedinIn />;
  if (p.includes('twitter') || p.includes('x.com')) return <FaTwitter />;
  if (p.includes('instagram')) return <FaInstagram />;
  if (p.includes('youtube')) return <FaYoutube />;
  if (p.includes('facebook')) return <FaFacebookF />;
  if (p.includes('leetcode')) return <SiLeetcode />;
  return <FaGlobe />;
};

/**
 * Lightweight IntersectionObserver hook for scroll-triggered reveal animations.
 */
function useRevealOnScroll() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 120) {
      setVisible(true);
      return undefined;
    }

    const fallbackTimer = setTimeout(() => setVisible(true), 500);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          clearTimeout(fallbackTimer);
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(node);
    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  return [ref, visible];
}

/**
 * Smooth spring-interpolated scroll progress (0..1) over a target container.
 * Drives the 3D HeroParallax stage without external ESM dependencies.
 */
export function useParallaxProgress(containerRef) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let target = 0;
    let current = 0;
    let rafId = null;

    const computeTarget = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.35);
      const raw = -rect.top / total;
      target = Math.max(0, Math.min(1, raw));
    };

    const tick = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.0005) {
        current = target;
      }
      setProgress(current);
      rafId = requestAnimationFrame(tick);
    };

    computeTarget();
    window.addEventListener('scroll', computeTarget, { passive: true });
    window.addEventListener('resize', computeTarget);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', computeTarget);
      window.removeEventListener('resize', computeTarget);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  return progress;
}

/**
 * Animated radial spotlight beam (Aceternity / Sohail Koutari aesthetic).
 */
export const SpotlightBeam = ({ className = '' }) => (
  <div className={`pf-spotlight-wrap ${className}`} aria-hidden="true">
    <svg
      className="pf-spotlight-svg"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
    >
      <g filter="url(#pf-spotlight-blur)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill="currentColor"
          fillOpacity="0.21"
        />
      </g>
      <defs>
        <filter
          id="pf-spotlight-blur"
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="151" result="effect1_foregroundBlur" />
        </filter>
      </defs>
    </svg>
  </div>
);

/**
 * Smooth rotating word animation inspired by Sohail Koutari's hero section.
 */
export const FlipWords = ({ words = [], duration = 2600, className = '' }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!words.length) return undefined;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, duration);
    return () => clearInterval(id);
  }, [words.length, duration]);

  if (!words.length) return null;

  return (
    <span className={`pf-flip-words ${className}`}>
      <span key={words[index]} className="pf-flip-word-item">
        {words[index]}
      </span>
    </span>
  );
};

/**
 * Staggered word blur-to-sharp reveal (Aceternity TextGenerateEffect).
 */
export const TextGenerateEffect = ({ words = '', className = '' }) => {
  const wordList = String(words).trim().split(/\s+/).filter(Boolean);
  if (!wordList.length) return null;

  return (
    <p className={`pf-text-gen ${className}`}>
      {wordList.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="pf-text-gen-word"
          style={{ animationDelay: `${Math.min(idx * 0.045, 1.4)}s` }}
        >
          {word}{' '}
        </span>
      ))}
    </p>
  );
};

/**
 * Sohail Koutari / Aceternity CardHoverEffect grid with a single gliding highlight pill.
 */
export const HoverEffectGrid = ({ items = [] }) => {
  const gridRef = useRef(null);
  const itemRefs = useRef([]);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [pillStyle, setPillStyle] = useState({ opacity: 0, left: 0, top: 0, width: 0, height: 0 });

  const handleEnter = (idx) => {
    setHoveredIdx(idx);
    const el = itemRefs.current[idx];
    if (!el) return;
    setPillStyle({
      opacity: 1,
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
    });
  };

  return (
    <div
      ref={gridRef}
      className="pf-hover-grid"
      onMouseLeave={() => {
        setHoveredIdx(null);
        setPillStyle((prev) => ({ ...prev, opacity: 0 }));
      }}
    >
      <div
        className="pf-hover-pill"
        aria-hidden="true"
        style={{
          opacity: pillStyle.opacity,
          transform: `translate3d(${pillStyle.left}px, ${pillStyle.top}px, 0)`,
          width: pillStyle.width,
          height: pillStyle.height,
        }}
      />
      {items.map((card, i) => (
        <a
          key={card.title}
          href={card.href}
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          onMouseEnter={() => handleEnter(i)}
          className={`pf-hover-item ${hoveredIdx === i ? 'is-hovered' : ''}`}
        >
          <div className="pf-hover-card">
            <div className="pf-gtkm-top">
              <div className="pf-gtkm-icon">{card.icon}</div>
              <FaArrowUp
                className="pf-gtkm-arrow"
                style={{ transform: 'rotate(45deg)' }}
              />
            </div>
            <h4>{card.title}</h4>
            <p>{card.description}</p>
          </div>
        </a>
      ))}
    </div>
  );
};

/**
 * Interactive cursor-tracking spotlight card container with scroll reveal.
 */
export const SpotlightCard = ({ children, className = '', style, onClick, delay = 0 }) => {
  const [ref, visible] = useRevealOnScroll();

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card pf-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}s`, ...style }}
    >
      {children}
    </div>
  );
};

/**
 * Scroll-reveal wrapper for section headings and blocks.
 */
export const Reveal = ({ children, className = '', delay = 0 }) => {
  const [ref, visible] = useRevealOnScroll();

  return (
    <div
      ref={ref}
      className={`pf-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
};
