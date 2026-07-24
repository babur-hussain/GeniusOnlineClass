import HeroSection from '../models/cms/HeroSection.js';
import SiteSettings from '../models/cms/SiteSettings.js';
import FAQ from '../models/cms/FAQ.js';
import logger from '../../utils/logger.js';

// Generic model resolver
const getModel = (modelName) => {
  switch (modelName.toLowerCase()) {
    case 'hero': return HeroSection;
    case 'faq': return FAQ;
    case 'settings': return SiteSettings;
    default: throw new Error(`Model ${modelName} not found`);
  }
};

/**
 * Generic CMS Document Fetcher (Public)
 * Only fetches published content unless admin override is provided
 */
export const getContent = async (req, res, next) => {
  try {
    const { modelType } = req.params;
    const { page, category } = req.query;
    const Model = getModel(modelType);

    const filter = { status: 'Published' };
    
    // Allow admins to preview drafts
    if (req.user && ['admin', 'super_admin'].includes(req.user.role)) {
      delete filter.status;
    }

    if (page) filter.page = page;
    if (category) filter.category = category;

    const data = await Model.find(filter).populate('background.media floatingElements.image seo.ogImage');

    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

/**
 * Generic CMS Document Creator / Updater (Admin)
 */
export const saveContent = async (req, res, next) => {
  try {
    const { modelType } = req.params;
    const payload = req.body;
    const Model = getModel(modelType);

    let doc;
    if (payload._id) {
      // Update existing
      doc = await Model.findByIdAndUpdate(payload._id, payload, { new: true, runValidators: true });
    } else {
      // Create new
      doc = await Model.create(payload);
    }

    logger.info(`[CMS] User ${req.user.id} modified ${modelType} ${doc._id}`);

    res.status(200).json({ success: true, message: 'Content saved successfully', data: doc });
  } catch (error) {
    next(error);
  }
};

/**
 * Update Status (Publish / Draft / Archive)
 */
export const updateContentStatus = async (req, res, next) => {
  try {
    const { modelType, id } = req.params;
    const { status } = req.body;
    const Model = getModel(modelType);

    const doc = await Model.findByIdAndUpdate(id, { status }, { new: true });
    
    if (!doc) return res.status(404).json({ success: false, message: 'Document not found' });

    res.status(200).json({ success: true, message: `Status updated to ${status}` });
  } catch (error) {
    next(error);
  }
};
