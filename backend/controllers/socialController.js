const SocialLink = require('../models/SocialLink');

const getSocialLinks = async (req, res, next) => {
  try {
    const filter = req.user ? {} : { isActive: true };
    const links = await SocialLink.find(filter).sort({ order: 1 });
    res.json({ success: true, data: links });
  } catch (error) { next(error); }
};

const updateSocialLinks = async (req, res, next) => {
  try {
    const { links } = req.body;
    // Replace all with new set
    await SocialLink.deleteMany({});
    const created = await SocialLink.insertMany(links);
    res.json({ success: true, data: created, message: 'Social links updated' });
  } catch (error) { next(error); }
};

const createSocialLink = async (req, res, next) => {
  try {
    const link = await SocialLink.create(req.body);
    res.status(201).json({ success: true, data: link, message: 'Social link added' });
  } catch (error) { next(error); }
};

const updateSocialLink = async (req, res, next) => {
  try {
    const link = await SocialLink.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!link) return res.status(404).json({ success: false, message: 'Link not found' });
    res.json({ success: true, data: link, message: 'Social link updated' });
  } catch (error) { next(error); }
};

const deleteSocialLink = async (req, res, next) => {
  try {
    await SocialLink.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Social link deleted' });
  } catch (error) { next(error); }
};

module.exports = { getSocialLinks, updateSocialLinks, createSocialLink, updateSocialLink, deleteSocialLink };
