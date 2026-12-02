import React, { useEffect, useState } from 'react';
import { FaGraduationCap, FaUniversity, FaCalendarAlt, FaAward } from 'react-icons/fa';
import { getEducation } from '../../services/api';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import '../../styles/portfolio.css';

const FALLBACK_EDUCATION = [
  {
    _id: 'fed1',
    degree: 'Master of Computer Application (MCA)',
    institute: 'Indus University, Ahmedabad',
    startYear: '2025',
    endYear: 'Present',
    description:
      'Currently pursuing postgraduate studies focused on Artificial Intelligence, Machine Learning, and Full-Stack Software Engineering.',
    grade: 'Currently Pursuing',
  },
  {
    _id: 'fed2',
    degree: 'Bachelor of Computer Application (BCA)',
    institute: 'Indus University, Ahmedabad',
    startYear: '2022',
    endYear: '2025',
    description:
      'Completed undergraduate degree in Computer Applications with strong foundations in programming, databases, and web development.',
    grade: 'CGPA: 8.00 / 10.00',
  },
  {
    _id: 'fed3',
    degree: 'Secondary & Higher Secondary Certificate',
    institute: 'Tejas Shikhshan Sankul',
    startYear: '2019',
    endYear: '2022',
    description: 'Completed secondary and higher secondary schooling.',
    grade: 'Percentage: 60%',
  },
];

const EducationSection = () => {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEducation()
      .then((r) => {
        const rows = r.data?.data || [];
        setEducation(rows.length ? rows : FALLBACK_EDUCATION);
        setLoading(false);
      })
      .catch(() => {
        setEducation(FALLBACK_EDUCATION);
        setLoading(false);
      });
  }, []);

  return (
    <section className="pf-education section" id="education">
      <div className="container">
        <Reveal>
          <div className="section-heading">
            <div className="tag">Academics</div>
            <h2>
              Education &amp; <span className="text-gradient">Qualifications</span>
            </h2>
            <p>Formal academic background and computer science credentials</p>
          </div>
        </Reveal>

        {loading ? (
          <div className="spinner" />
        ) : (
          <div className="pf-edu-grid">
            {education.map((edu, idx) => (
              <SpotlightCard key={edu._id} className="pf-edu-card" delay={idx * 0.05}>
                <div className="pf-card-icon-box">
                  <FaGraduationCap />
                </div>
                <h3>{edu.degree}</h3>
                <div className="pf-edu-institute">
                  <FaUniversity />
                  <span>{edu.institute}</span>
                </div>
                <div className="pf-edu-year">
                  <FaCalendarAlt />
                  <span>
                    {edu.startYear} — {edu.endYear}
                  </span>
                </div>
                {edu.description && <p className="pf-edu-desc">{edu.description}</p>}
                {edu.grade && (
                  <span className="pf-edu-grade">
                    <FaAward /> {edu.grade}
                  </span>
                )}
              </SpotlightCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default EducationSection;
