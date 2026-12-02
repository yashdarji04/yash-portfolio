import React, { useEffect, useState } from 'react';
import {
  FaCode,
  FaReact,
  FaGlobe,
  FaServer,
  FaMobileAlt,
  FaRocket,
  FaPalette,
  FaLaptopCode,
} from 'react-icons/fa';
import { getServices } from '../../services/api';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import '../../styles/portfolio.css';

const getServiceIcon = (title = '', iconKey = '') => {
  const t = `${title} ${iconKey}`.toLowerCase();
  if (t.includes('react')) return <FaReact />;
  if (t.includes('front') || t.includes('web')) return <FaLaptopCode />;
  if (t.includes('api') || t.includes('backend') || t.includes('server')) return <FaServer />;
  if (t.includes('mobile') || t.includes('app')) return <FaMobileAlt />;
  if (t.includes('design') || t.includes('ui')) return <FaPalette />;
  if (t.includes('speed') || t.includes('seo')) return <FaRocket />;
  if (t.includes('globe')) return <FaGlobe />;
  return <FaCode />;
};

const FALLBACK_SERVICES = [
  {
    _id: 'fs1',
    title: 'AI/ML & LLM Integration',
    description:
      'Building Generative AI and LLM-powered product features, prompt engineering workflows, data preprocessing pipelines, and model API integrations.',
    icon: 'pi pi-cog',
  },
  {
    _id: 'fs2',
    title: 'Full-Stack MERN Development',
    description:
      'Architecting end-to-end web applications with React.js, Node.js, Express.js, MongoDB, JWT authentication, and real-time Socket.IO events.',
    icon: 'pi pi-server',
  },
  {
    _id: 'fs3',
    title: 'Responsive Frontend Engineering',
    description:
      'Crafting fast, mobile-first user interfaces with React.js, modern JavaScript, Tailwind CSS, Bootstrap, and clean component architecture.',
    icon: 'pi pi-desktop',
  },
  {
    _id: 'fs4',
    title: 'REST APIs & Database Design',
    description:
      'Designing scalable RESTful APIs and relational/NoSQL schemas in MongoDB and MySQL with validation, security, and performance tuning.',
    icon: 'pi pi-database',
  },
];

const ServicesSection = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    getServices()
      .then((r) => {
        const rows = r.data?.data || [];
        setServices(rows.length ? rows : FALLBACK_SERVICES);
      })
      .catch(() => setServices(FALLBACK_SERVICES));
  }, []);

  if (!services.length) return null;

  return (
    <section className="pf-services section" id="services">
      <div className="container">
        <Reveal>
          <div className="section-heading">
            <div className="tag">What I Offer</div>
            <h2>
              Specialized <span className="text-gradient">Services</span>
            </h2>
            <p>Delivering high-quality, modern web engineering solutions tailored to your goals</p>
          </div>
        </Reveal>

        <div className="pf-services-grid">
          {services.map((svc, idx) => (
            <SpotlightCard key={svc._id} className="pf-service-card" delay={idx * 0.05}>
              <div className="pf-card-icon-box">
                {getServiceIcon(svc.title, svc.icon)}
              </div>
              <h3>{svc.title}</h3>
              <p>{svc.description}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
