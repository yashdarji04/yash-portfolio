const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  name: { type: String, default: 'Yash Darji', trim: true },
  title: { type: String, default: 'AI/ML Engineer & Full-Stack Developer', trim: true },
  titles: [{ type: String }],
  bio: {
    type: String,
    default:
      'AI/ML Engineer and Full-Stack Developer with practical internship experience in Artificial Intelligence, Machine Learning, Generative AI, LLM-based applications, Python, and MERN stack web development.',
  },
  about: {
    type: String,
    default:
      'AI/ML Engineer and Full-Stack Developer with practical internship experience in Artificial Intelligence, Machine Learning, Generative AI, LLM-based applications, Python, and web development. Currently pursuing MCA at Indus University, Ahmedabad.',
  },
  email: { type: String, default: 'yashdarji7013@gmail.com' },
  phone: { type: String, default: '+91 8490028538' },
  location: { type: String, default: 'Ahmedabad, Gujarat' },
  profileImage: { type: String, default: '' },
  availability: { type: String, enum: ['Available', 'Busy', 'Open to Work'], default: 'Open to Work' },
  githubUrl: { type: String, default: 'https://github.com/yashdarji04' },
  linkedinUrl: { type: String, default: 'https://www.linkedin.com/in/yash-darji-6327822a8/' },
  twitterUrl: { type: String, default: '' },
  instagramUrl: { type: String, default: '' },
  resumeUrl: { type: String, default: '' },
  yearsOfExperience: { type: String, default: '1+' },
  projectsCompleted: { type: String, default: '10+' },
}, { timestamps: true });

module.exports = mongoose.model('Profile', ProfileSchema);
