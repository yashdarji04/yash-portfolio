const Service = require('../models/Service');

const getServices = async (req, res, next) => {
  try {
    const filter = req.user ? {} : { isActive: true };
    const services = await Service.find(filter).sort({ order: 1 });
    res.json({ success: true, data: services });
  } catch (error) { next(error); }
};

const createService = async (req, res, next) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json({ success: true, data: service, message: 'Service added successfully' });
  } catch (error) { next(error); }
};

const updateService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
    res.json({ success: true, data: service, message: 'Service updated successfully' });
  } catch (error) { next(error); }
};

const deleteService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
    res.json({ success: true, message: 'Service deleted successfully' });
  } catch (error) { next(error); }
};

module.exports = { getServices, createService, updateService, deleteService };
