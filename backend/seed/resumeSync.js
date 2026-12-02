require('dotenv').config();
const mongoose = require('mongoose');
const Profile = require('../models/Profile');
const Skill = require('../models/Skill');
const Project = require('../models/Project');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const Service = require('../models/Service');
const SocialLink = require('../models/SocialLink');
const SiteSettings = require('../models/SiteSettings');

const syncResumeData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio_cms';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    const existingProfile = await Profile.findOne();
    const preservedImage = existingProfile?.profileImage || '';
    const preservedResumeUrl = existingProfile?.resumeUrl || '';
    const linkedinUrl =
      existingProfile?.linkedinUrl || 'https://www.linkedin.com/in/yash-darji';
    const githubUrl = 'https://github.com/yashdarji04';

    await Profile.deleteMany({});
    await Profile.create({
      name: 'Yash Darji',
      title: 'AI/ML Engineer & Full-Stack Developer',
      titles: [
        'AI/ML Engineer',
        'Full-Stack Developer',
        'GenAI & LLM Developer',
        'MERN Stack Developer',
      ],
      bio: 'AI/ML Engineer and Full-Stack Developer with practical internship experience in Artificial Intelligence, Machine Learning, Generative AI, LLM-based applications, Python, and MERN stack web development.',
      about:
        'AI/ML Engineer and Full-Stack Developer with practical internship experience in Artificial Intelligence, Machine Learning, Generative AI, LLM-based applications, Python, and web development. Experienced in developing AI-powered application features, data preprocessing, model evaluation, API integration, and responsive web applications. Strong knowledge of React.js, Node.js, Express.js, MongoDB, REST APIs, and Git/GitHub, with hands-on experience developing full-stack MERN projects. Currently pursuing MCA at Indus University, Ahmedabad.',
      email: 'yashdarji7013@gmail.com',
      phone: '+91 8490028538',
      location: 'Ahmedabad, Gujarat',
      profileImage: preservedImage,
      availability: 'Open to Work',
      githubUrl,
      linkedinUrl,
      twitterUrl: existingProfile?.twitterUrl || '',
      instagramUrl: existingProfile?.instagramUrl || '',
      resumeUrl: preservedResumeUrl,
      yearsOfExperience: '1+',
      projectsCompleted: '10+',
    });

    await Skill.deleteMany({});
    const skills = [
      // AI & Machine Learning
      { name: 'Artificial Intelligence', category: 'AI & Machine Learning', level: 88, icon: 'ai', order: 1 },
      { name: 'Machine Learning', category: 'AI & Machine Learning', level: 88, icon: 'ml', order: 2 },
      { name: 'Generative AI', category: 'AI & Machine Learning', level: 86, icon: 'genai', order: 3 },
      { name: 'LLMs', category: 'AI & Machine Learning', level: 85, icon: 'llm', order: 4 },
      { name: 'Prompt Engineering', category: 'AI & Machine Learning', level: 88, icon: 'prompt', order: 5 },
      { name: 'Model Evaluation', category: 'AI & Machine Learning', level: 82, icon: 'eval', order: 6 },
      { name: 'Data Preprocessing', category: 'AI & Machine Learning', level: 86, icon: 'data', order: 7 },

      // AI/ML Libraries
      { name: 'NumPy', category: 'AI/ML Libraries', level: 86, icon: 'numpy', order: 8 },
      { name: 'Pandas', category: 'AI/ML Libraries', level: 88, icon: 'pandas', order: 9 },
      { name: 'Scikit-learn', category: 'AI/ML Libraries', level: 85, icon: 'scikitlearn', order: 10 },

      // Frontend Development
      { name: 'React.js', category: 'Frontend', level: 92, icon: 'react', order: 11 },
      { name: 'HTML5', category: 'Frontend', level: 95, icon: 'html5', order: 12 },
      { name: 'CSS3', category: 'Frontend', level: 92, icon: 'css3', order: 13 },
      { name: 'Tailwind CSS', category: 'Frontend', level: 90, icon: 'tailwind', order: 14 },
      { name: 'Bootstrap', category: 'Frontend', level: 88, icon: 'bootstrap', order: 15 },
      { name: 'jQuery', category: 'Frontend', level: 82, icon: 'jquery', order: 16 },

      // Backend Development
      { name: 'Node.js', category: 'Backend', level: 88, icon: 'nodejs', order: 17 },
      { name: 'Express.js', category: 'Backend', level: 88, icon: 'express', order: 18 },
      { name: 'REST APIs', category: 'Backend', level: 90, icon: 'restapi', order: 19 },

      // Databases
      { name: 'MongoDB', category: 'Database', level: 88, icon: 'mongodb', order: 20 },
      { name: 'MySQL', category: 'Database', level: 84, icon: 'mysql', order: 21 },

      // Programming Languages
      { name: 'Python', category: 'Programming Languages', level: 90, icon: 'python', order: 22 },
      { name: 'JavaScript', category: 'Programming Languages', level: 92, icon: 'javascript', order: 23 },
      { name: 'Java', category: 'Programming Languages', level: 80, icon: 'java', order: 24 },
      { name: 'C', category: 'Programming Languages', level: 80, icon: 'c', order: 25 },
      { name: 'C++', category: 'Programming Languages', level: 82, icon: 'cpp', order: 26 },

      // Tools & Technologies
      { name: 'Git', category: 'Tools', level: 90, icon: 'git', order: 27 },
      { name: 'GitHub', category: 'Tools', level: 90, icon: 'github', order: 28 },
      { name: 'Postman', category: 'Tools', level: 88, icon: 'postman', order: 29 },
      { name: 'VS Code', category: 'Tools', level: 94, icon: 'vscode', order: 30 },
      { name: 'Socket.IO', category: 'Tools', level: 84, icon: 'socketio', order: 31 },
      { name: 'Cloudinary', category: 'Tools', level: 85, icon: 'cloudinary', order: 32 },
      { name: 'npm', category: 'Tools', level: 90, icon: 'npm', order: 33 },
    ];
    await Skill.insertMany(skills);

    await Experience.deleteMany({});
    await Experience.insertMany([
      {
        company: 'Oogam AI',
        position: 'AI/ML Engineer Intern',
        location: 'Ahmedabad, Gujarat',
        startDate: new Date('2026-07-01'),
        endDate: new Date('2026-10-31'),
        isCurrent: false,
        description:
          'Developed and improved AI/ML-based application features using Python, Machine Learning, and data preprocessing techniques. Preprocessed and cleaned datasets for model training including feature engineering and validation. Worked with Generative AI and LLM-based applications (prompt engineering, response evaluation, AI feature integration) and integrated AI/ML models into web applications via REST APIs.',
        technologies: [
          'Python',
          'Machine Learning',
          'Generative AI',
          'LLMs',
          'Prompt Engineering',
          'Data Preprocessing',
          'REST APIs',
          'Git/GitHub',
        ],
        order: 1,
      },
      {
        company: 'CoreXtrime',
        position: 'React.js Intern',
        location: 'Ahmedabad, Gujarat',
        startDate: new Date('2025-12-01'),
        endDate: new Date('2026-06-30'),
        isCurrent: false,
        description:
          'Developed and maintained responsive web applications using React.js, JavaScript, HTML5, and CSS3. Collaborated with senior developers to implement reusable UI components and improve overall user experience. Participated in code reviews, debugging, and performance optimization while contributing to real-time projects through iterative development cycles.',
        technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Git', 'GitHub'],
        order: 2,
      },
    ]);

    await Project.deleteMany({});
    await Project.insertMany([
      {
        title: 'FarmBazar',
        description:
          'Full-stack marketplace connecting farmers directly with customers. Features role-based JWT authentication (Admin, Farmer, Customer), product & inventory management, cart, wishlist, orders, delivery tracking, reviews, complaints, farmer/admin dashboards, real-time Socket.IO order updates, Cloudinary image uploads, and Node.js/Express.js + MongoDB REST APIs.',
        technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Socket.IO', 'Cloudinary'],
        githubUrl: 'https://github.com/yashdarji04',
        demoUrl: 'https://farm-bazar.vercel.app/',
        featured: true,
        category: 'Full-Stack',
        isActive: true,
        order: 1,
      },
      {
        title: 'Hospital Management System (HMS)',
        description:
          'Web-based Hospital Management System to manage patient records, doctor schedules, and appointments. Built with PHP server-side logic and MySQL database management with full CRUD operations and role-based access control across Admin, Doctor, and Patient modules.',
        technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
        githubUrl: 'https://github.com/yashdarji04',
        demoUrl: 'https://hms-chi-seven.vercel.app/',
        featured: true,
        category: 'Web',
        isActive: true,
        order: 2,
      },
      {
        title: 'Fast & Fresh — Food Ordering System',
        description:
          'Responsive front-end food ordering web application ("Fast & Fresh") with category browsing, search, top picks, menu exploration, and interactive cart functionality. Built with vanilla JavaScript for dynamic cart updates, item quantity control, and order summary, styled with CSS3 Flexbox/Grid for a mobile-friendly layout.',
        technologies: ['HTML5', 'CSS3', 'JavaScript'],
        githubUrl: 'https://github.com/yashdarji04',
        demoUrl: 'https://fast-and-fresh-nu.vercel.app/',
        featured: true,
        category: 'Web',
        isActive: true,
        order: 3,
      },
    ]);

    await Education.deleteMany({});
    await Education.insertMany([
      {
        degree: 'Master of Computer Application (MCA)',
        institute: 'Indus University, Ahmedabad',
        startYear: '2025',
        endYear: 'Present',
        description:
          'Currently pursuing postgraduate studies focused on Artificial Intelligence, Machine Learning, and Full-Stack Software Engineering.',
        grade: 'Currently Pursuing',
        order: 1,
      },
      {
        degree: 'Bachelor of Computer Application (BCA)',
        institute: 'Indus University, Ahmedabad',
        startYear: '2022',
        endYear: '2025',
        description:
          'Completed undergraduate degree in Computer Applications with strong foundations in programming, databases, and web development.',
        grade: 'CGPA: 8.00 / 10.00',
        order: 2,
      },
      {
        degree: 'Secondary & Higher Secondary Certificate',
        institute: 'Tejas Shikhshan Sankul',
        startYear: '2019',
        endYear: '2022',
        description: 'Completed secondary and higher secondary schooling.',
        grade: 'Percentage: 60%',
        order: 3,
      },
    ]);

    await Service.deleteMany({});
    await Service.insertMany([
      {
        title: 'AI/ML & LLM Integration',
        description:
          'Building Generative AI and LLM-powered product features, prompt engineering workflows, data preprocessing pipelines, and model API integrations.',
        icon: 'pi pi-cog',
        isActive: true,
        order: 1,
      },
      {
        title: 'Full-Stack MERN Development',
        description:
          'Architecting end-to-end web applications with React.js, Node.js, Express.js, MongoDB, JWT authentication, and real-time Socket.IO events.',
        icon: 'pi pi-server',
        isActive: true,
        order: 2,
      },
      {
        title: 'Responsive Frontend Engineering',
        description:
          'Crafting fast, mobile-first user interfaces with React.js, modern JavaScript, Tailwind CSS, Bootstrap, and clean component architecture.',
        icon: 'pi pi-desktop',
        isActive: true,
        order: 3,
      },
      {
        title: 'REST APIs & Database Design',
        description:
          'Designing scalable RESTful APIs and relational/NoSQL schemas in MongoDB and MySQL with validation, security, and performance tuning.',
        icon: 'pi pi-database',
        isActive: true,
        order: 4,
      },
    ]);

    await SocialLink.deleteMany({});
    await SocialLink.insertMany([
      { platform: 'GitHub', url: githubUrl, icon: 'github', isActive: true, order: 1 },
      { platform: 'LinkedIn', url: linkedinUrl, icon: 'linkedin', isActive: true, order: 2 },
    ]);

    await SiteSettings.deleteMany({});
    await SiteSettings.create({
      siteTitle: 'Yash Darji | AI/ML Engineer & Full-Stack Developer',
      description:
        'Portfolio of Yash Darji — AI/ML Engineer and Full-Stack Developer skilled in Python, Generative AI, LLMs, React.js, Node.js, Express.js, and MongoDB.',
      themeMode: 'dark',
      contactEmail: 'yashdarji7013@gmail.com',
      phone: '+91 8490028538',
      location: 'Ahmedabad, Gujarat',
      isUnderMaintenance: false,
      accentColor: '#6366f1',
    });

    console.log('✅ Synced Profile, 33 Skills, 2 Experiences, 3 Projects, 3 Education, 4 Services, Social Links, and Site Settings.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Resume sync failed:', err.message);
    process.exit(1);
  }
};

syncResumeData();
