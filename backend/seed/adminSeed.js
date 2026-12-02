require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Profile = require('../models/Profile');
const Skill = require('../models/Skill');
const Project = require('../models/Project');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const Service = require('../models/Service');
const SocialLink = require('../models/SocialLink');
const SiteSettings = require('../models/SiteSettings');

/**
 * Admin Initializer Script
 * ─────────────────────────────────────────────────────────────
 * This script ONLY initializes the Admin account in the database.
 * No hardcoded portfolio content (Skills, Projects, Experience, Education, etc.)
 * is stored in this file.
 *
 * All portfolio data is created and managed MANUALLY by the admin
 * via the Admin Panel UI and saved directly into the MongoDB backend.
 *
 * Optional flags:
 *   node seed/adminSeed.js               -> Ensures Admin account exists
 *   node seed/adminSeed.js --reset-all   -> Clears existing dummy content so you can enter everything manually
 */

const seed = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio_cms';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    const isReset = process.argv.includes('--reset-all');

    if (isReset) {
      console.log('🧹 Clearing old dummy data (Profile, Skills, Projects, Experience, Education, Services)...');
      await Promise.all([
        Profile.deleteMany({}),
        Skill.deleteMany({}),
        Project.deleteMany({}),
        Experience.deleteMany({}),
        Education.deleteMany({}),
        Service.deleteMany({}),
        SocialLink.deleteMany({}),
        SiteSettings.deleteMany({}),
      ]);
      console.log('✨ All old content removed. Ready for manual admin entry.');
    }

    // ── Create or Verify Admin User Only ──────────────────────
    const adminEmail = process.env.ADMIN_SEED_EMAIL || 'admin@yash.dev';
    const adminPassword = process.env.ADMIN_SEED_PASSWORD || 'Admin@123';

    let admin = await User.findOne({ email: adminEmail });

    if (!admin) {
      admin = await User.create({
        name: 'Admin',
        email: adminEmail,
        password: adminPassword,
      });
      console.log(`✅ Admin account created: ${adminEmail}`);
    } else {
      console.log(`ℹ️  Admin account already exists: ${admin.email}`);
    }

    console.log('\n─────────────────────────────────────────────────────────');
    console.log('🚀 Admin setup ready!');
    console.log('All portfolio content (Profile, Skills, Projects, Experience, etc.)');
    console.log('can now be added manually through the Admin Panel:');
    console.log('👉 http://localhost:3000/admin');
    console.log('─────────────────────────────────────────────────────────\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Admin initialization failed:', error.message);
    process.exit(1);
  }
};

seed();
