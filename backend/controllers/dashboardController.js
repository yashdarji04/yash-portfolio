const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const Service = require('../models/Service');
const ContactMessage = require('../models/ContactMessage');

const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalProjects,
      featuredProjects,
      totalSkills,
      totalExperience,
      totalEducation,
      totalServices,
      totalMessages,
      unreadMessages,
      recentMessages,
      recentProjects,
      messagesByStatus,
    ] = await Promise.all([
      Project.countDocuments({ isActive: true }),
      Project.countDocuments({ featured: true, isActive: true }),
      Skill.countDocuments({ isActive: true }),
      Experience.countDocuments(),
      Education.countDocuments(),
      Service.countDocuments({ isActive: true }),
      ContactMessage.countDocuments(),
      ContactMessage.countDocuments({ status: 'new' }),
      ContactMessage.find().sort({ createdAt: -1 }).limit(5),
      Project.find({ isActive: true }).sort({ createdAt: -1 }).limit(5),
      ContactMessage.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ]),
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          totalProjects,
          featuredProjects,
          totalSkills,
          totalExperience,
          totalEducation,
          totalServices,
          totalMessages,
          unreadMessages,
        },
        recentMessages,
        recentProjects,
        messagesByStatus,
      },
    });
  } catch (error) { next(error); }
};

module.exports = { getDashboardStats };
