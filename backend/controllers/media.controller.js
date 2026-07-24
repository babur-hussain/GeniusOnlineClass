import MediaAsset from '../models/cms/MediaAsset.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../services/upload.service.js';
import logger from '../../utils/logger.js';

/**
 * Upload new media to the library
 */
export const uploadMedia = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const { title, folder = 'general', tags = '', altText } = req.body;
    const tagsArray = tags.split(',').map(t => t.trim()).filter(Boolean);

    // 1. Push to Cloudinary
    const cloudinaryRes = await uploadToCloudinary(req.file.path, `genius/${folder}`);

    // 2. Save Reference in MongoDB
    const media = await MediaAsset.create({
      title: title || req.file.originalname,
      publicId: cloudinaryRes.public_id,
      url: cloudinaryRes.url,
      format: cloudinaryRes.format,
      bytes: cloudinaryRes.bytes,
      resourceType: cloudinaryRes.url.includes('/video/') ? 'video' : 'image',
      folder,
      tags: tagsArray,
      altText,
      uploadedBy: req.user.id
    });

    res.status(201).json({ success: true, data: media });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all media with pagination, folder filtering, and search
 */
export const getMediaLibrary = async (req, res, next) => {
  try {
    const { page = 1, limit = 50, folder, search, tag } = req.query;
    
    const filter = {};
    if (folder) filter.folder = folder;
    if (tag) filter.tags = tag;
    if (search) {
      filter.$text = { $search: search };
    }

    const media = await MediaAsset.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
      
    const total = await MediaAsset.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: media,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete Media Asset
 */
export const deleteMedia = async (req, res, next) => {
  try {
    const media = await MediaAsset.findById(req.params.id);
    if (!media) {
      return res.status(404).json({ success: false, message: 'Media not found' });
    }

    // 1. Remove from Cloudinary
    await deleteFromCloudinary(media.publicId, media.resourceType);

    // 2. Remove from Database
    await media.deleteOne();

    res.status(200).json({ success: true, message: 'Media deleted successfully' });
  } catch (error) {
    next(error);
  }
};
