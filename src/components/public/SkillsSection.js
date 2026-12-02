import React, { useEffect, useState } from 'react';
import {
  FaReact,
  FaNodeJs,
  FaJava,
  FaPython,
  FaCode,
  FaBrain,
  FaRobot,
  FaMagic,
  FaChartLine,
  FaDatabase,
  FaCloudUploadAlt,
  FaServer,
} from 'react-icons/fa';
import {
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiMongodb,
  SiMysql,
  SiPhp,
  SiBootstrap,
  SiJquery,
  SiGit,
  SiGithub,
  SiNextdotjs,
  SiTypescript,
  SiCplusplus,
  SiC,
  SiTailwindcss,
  SiExpress,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiPostman,
  SiVisualstudiocode,
  SiSocketdotio,
  SiNpm,
  SiOpenai,
} from 'react-icons/si';
import { getSkills } from '../../services/api';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import '../../styles/portfolio.css';

const BRAND_ICONS = {
  ai: { icon: <FaBrain />, color: '#818cf8' },
  ml: { icon: <FaRobot />, color: '#22d3ee' },
  genai: { icon: <SiOpenai />, color: '#10b981' },
  llm: { icon: <FaMagic />, color: '#a855f7' },
  prompt: { icon: <FaMagic />, color: '#f59e0b' },
  eval: { icon: <FaChartLine />, color: '#38bdf8' },
  data: { icon: <FaDatabase />, color: '#10b981' },
  numpy: { icon: <SiNumpy />, color: '#4DABCF' },
  pandas: { icon: <SiPandas />, color: '#818cf8' },
  scikitlearn: { icon: <SiScikitlearn />, color: '#F7931E' },
  html5: { icon: <SiHtml5 />, color: '#E34F26' },
  css3: { icon: <SiCss3 />, color: '#1572B6' },
  javascript: { icon: <SiJavascript />, color: '#F7DF1E' },
  react: { icon: <FaReact />, color: '#61DAFB' },
  nextjs: { icon: <SiNextdotjs />, color: 'var(--text-primary)' },
  nodejs: { icon: <FaNodeJs />, color: '#339933' },
  express: { icon: <SiExpress />, color: 'var(--text-primary)' },
  restapi: { icon: <FaServer />, color: '#22d3ee' },
  tailwind: { icon: <SiTailwindcss />, color: '#38BDF8' },
  php: { icon: <SiPhp />, color: '#777BB4' },
  mysql: { icon: <SiMysql />, color: '#4479A1' },
  mongodb: { icon: <SiMongodb />, color: '#47A248' },
  bootstrap: { icon: <SiBootstrap />, color: '#7952B3' },
  jquery: { icon: <SiJquery />, color: '#0769AD' },
  git: { icon: <SiGit />, color: '#F05032' },
  github: { icon: <SiGithub />, color: 'var(--text-primary)' },
  postman: { icon: <SiPostman />, color: '#FF6C37' },
  vscode: { icon: <SiVisualstudiocode />, color: '#007ACC' },
  socketio: { icon: <SiSocketdotio />, color: 'var(--text-primary)' },
  cloudinary: { icon: <FaCloudUploadAlt />, color: '#3448C5' },
  npm: { icon: <SiNpm />, color: '#CB3837' },
  java: { icon: <FaJava />, color: '#ED8B00' },
  c: { icon: <SiC />, color: '#A8B9CC' },
  cpp: { icon: <SiCplusplus />, color: '#00599C' },
  typescript: { icon: <SiTypescript />, color: '#3178C6' },
  python: { icon: <FaPython />, color: '#3776AB' },
};

const getSkillIcon = (iconKey, skillName) => {
  const key = (iconKey || skillName || '').toLowerCase().replace(/[^a-z0-9+]/g, '');
  if (key === 'ai' || key.includes('artificial')) return BRAND_ICONS.ai;
  if (key === 'ml' || key.includes('machinelearning')) return BRAND_ICONS.ml;
  if (key.includes('genai') || key.includes('generative')) return BRAND_ICONS.genai;
  if (key.includes('llm')) return BRAND_ICONS.llm;
  if (key.includes('prompt')) return BRAND_ICONS.prompt;
  if (key.includes('eval')) return BRAND_ICONS.eval;
  if (key === 'data' || key.includes('preprocess')) return BRAND_ICONS.data;
  if (key.includes('numpy')) return BRAND_ICONS.numpy;
  if (key.includes('pandas')) return BRAND_ICONS.pandas;
  if (key.includes('scikit')) return BRAND_ICONS.scikitlearn;
  if (key.includes('html')) return BRAND_ICONS.html5;
  if (key.includes('css') && !key.includes('tailwind')) return BRAND_ICONS.css3;
  if (key.includes('tailwind')) return BRAND_ICONS.tailwind;
  if (key.includes('script') || key === 'js') return BRAND_ICONS.javascript;
  if (key.includes('react')) return BRAND_ICONS.react;
  if (key.includes('next')) return BRAND_ICONS.nextjs;
  if (key.includes('node')) return BRAND_ICONS.nodejs;
  if (key.includes('express')) return BRAND_ICONS.express;
  if (key.includes('rest') || key.includes('api')) return BRAND_ICONS.restapi;
  if (key.includes('php')) return BRAND_ICONS.php;
  if (key.includes('mysql') || key.includes('sql')) return BRAND_ICONS.mysql;
  if (key.includes('mongo')) return BRAND_ICONS.mongodb;
  if (key.includes('boot')) return BRAND_ICONS.bootstrap;
  if (key.includes('jquery')) return BRAND_ICONS.jquery;
  if (key.includes('github')) return BRAND_ICONS.github;
  if (key.includes('git')) return BRAND_ICONS.git;
  if (key.includes('postman')) return BRAND_ICONS.postman;
  if (key.includes('vscode') || key.includes('visualstudio')) return BRAND_ICONS.vscode;
  if (key.includes('socket')) return BRAND_ICONS.socketio;
  if (key.includes('cloudinary')) return BRAND_ICONS.cloudinary;
  if (key === 'npm') return BRAND_ICONS.npm;
  if (key.includes('java') && !key.includes('script')) return BRAND_ICONS.java;
  if (key.includes('c++') || key === 'cpp') return BRAND_ICONS.cpp;
  if (key === 'c') return BRAND_ICONS.c;
  if (key.includes('type')) return BRAND_ICONS.typescript;
  if (key.includes('python')) return BRAND_ICONS.python;
  return { icon: <FaCode />, color: 'var(--primary-light)' };
};

const FALLBACK_SKILLS = [
  { _id: 'f1', name: 'Artificial Intelligence', category: 'AI & Machine Learning', level: 88, icon: 'ai' },
  { _id: 'f2', name: 'Machine Learning', category: 'AI & Machine Learning', level: 88, icon: 'ml' },
  { _id: 'f3', name: 'Generative AI', category: 'AI & Machine Learning', level: 86, icon: 'genai' },
  { _id: 'f4', name: 'LLMs', category: 'AI & Machine Learning', level: 85, icon: 'llm' },
  { _id: 'f5', name: 'Prompt Engineering', category: 'AI & Machine Learning', level: 88, icon: 'prompt' },
  { _id: 'f6', name: 'Model Evaluation', category: 'AI & Machine Learning', level: 82, icon: 'eval' },
  { _id: 'f7', name: 'Data Preprocessing', category: 'AI & Machine Learning', level: 86, icon: 'data' },
  { _id: 'f8', name: 'NumPy', category: 'AI/ML Libraries', level: 86, icon: 'numpy' },
  { _id: 'f9', name: 'Pandas', category: 'AI/ML Libraries', level: 88, icon: 'pandas' },
  { _id: 'f10', name: 'Scikit-learn', category: 'AI/ML Libraries', level: 85, icon: 'scikitlearn' },
  { _id: 'f11', name: 'React.js', category: 'Frontend', level: 92, icon: 'react' },
  { _id: 'f12', name: 'HTML5', category: 'Frontend', level: 95, icon: 'html5' },
  { _id: 'f13', name: 'CSS3', category: 'Frontend', level: 92, icon: 'css3' },
  { _id: 'f14', name: 'Tailwind CSS', category: 'Frontend', level: 90, icon: 'tailwind' },
  { _id: 'f15', name: 'Bootstrap', category: 'Frontend', level: 88, icon: 'bootstrap' },
  { _id: 'f16', name: 'jQuery', category: 'Frontend', level: 82, icon: 'jquery' },
  { _id: 'f17', name: 'Node.js', category: 'Backend', level: 88, icon: 'nodejs' },
  { _id: 'f18', name: 'Express.js', category: 'Backend', level: 88, icon: 'express' },
  { _id: 'f19', name: 'REST APIs', category: 'Backend', level: 90, icon: 'restapi' },
  { _id: 'f20', name: 'MongoDB', category: 'Database', level: 88, icon: 'mongodb' },
  { _id: 'f21', name: 'MySQL', category: 'Database', level: 84, icon: 'mysql' },
  { _id: 'f22', name: 'Python', category: 'Programming Languages', level: 90, icon: 'python' },
  { _id: 'f23', name: 'JavaScript', category: 'Programming Languages', level: 92, icon: 'javascript' },
  { _id: 'f24', name: 'Java', category: 'Programming Languages', level: 80, icon: 'java' },
  { _id: 'f25', name: 'C', category: 'Programming Languages', level: 80, icon: 'c' },
  { _id: 'f26', name: 'C++', category: 'Programming Languages', level: 82, icon: 'cpp' },
  { _id: 'f27', name: 'Git', category: 'Tools', level: 90, icon: 'git' },
  { _id: 'f28', name: 'GitHub', category: 'Tools', level: 90, icon: 'github' },
  { _id: 'f29', name: 'Postman', category: 'Tools', level: 88, icon: 'postman' },
  { _id: 'f30', name: 'VS Code', category: 'Tools', level: 94, icon: 'vscode' },
  { _id: 'f31', name: 'Socket.IO', category: 'Tools', level: 84, icon: 'socketio' },
  { _id: 'f32', name: 'Cloudinary', category: 'Tools', level: 85, icon: 'cloudinary' },
  { _id: 'f33', name: 'npm', category: 'Tools', level: 90, icon: 'npm' },
];

const SkillsSection = () => {
  const [skills, setSkills] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSkills()
      .then((r) => {
        const rows = r.data?.data || [];
        setSkills(rows.length ? rows : FALLBACK_SKILLS);
        setLoading(false);
      })
      .catch(() => {
        setSkills(FALLBACK_SKILLS);
        setLoading(false);
      });
  }, []);

  const filtered = activeFilter === 'All' ? skills : skills.filter((s) => s.category === activeFilter);
  const availableCats = ['All', ...new Set(skills.map((s) => s.category).filter(Boolean))];

  return (
    <section className="pf-skills section" id="skills">
      <div className="container">
        <Reveal>
          <div className="section-heading">
            <div className="tag">Tech Stack</div>
            <h2>
              Technologies &amp; <span className="text-gradient">Skillset</span>
            </h2>
            <p>AI/ML frameworks, full-stack web technologies, databases, and developer tools</p>
          </div>
        </Reveal>

        <div className="pf-filter-bar">
          {availableCats.map((cat) => (
            <button
              key={cat}
              className={`pf-filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="spinner" />
        ) : (
          <div className="pf-skills-grid">
            {filtered.map((skill, idx) => {
              const brand = getSkillIcon(skill.icon, skill.name);
              return (
                <SpotlightCard key={skill._id} className="pf-skill-card" delay={Math.min(idx * 0.03, 0.25)}>
                  <div className="pf-skill-head">
                    <div className="pf-skill-icon-wrap" style={{ color: brand.color }}>
                      {brand.icon}
                    </div>
                    {skill.category && <span className="pf-skill-cat">{skill.category}</span>}
                  </div>
                  <div className="pf-skill-name">{skill.name}</div>
                  <div className="pf-skill-bar-wrap">
                    <div className="pf-skill-bar">
                      <div className="pf-skill-bar-fill" style={{ width: `${skill.level}%` }} />
                    </div>
                    <div className="pf-skill-level">
                      <span>Proficiency</span>
                      <span>{skill.level}%</span>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
