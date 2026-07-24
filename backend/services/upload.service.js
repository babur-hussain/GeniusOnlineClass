import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import logger from '../utils/logger.js';

// Configuration
cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

/**
 * Uploads a local file to Cloudinary and removes it from local disk
 * @param {string} localFilePath Path to the file in /uploads
 * @param {string} folder Destination folder in Cloudinary
 * @returns {Promise<Object>} Cloudinary upload result
 */
export const uploadToCloudinary = async (localFilePath, folder = 'genius') => {
  try {
    if (!localFilePath) return null;
    
    // Upload the file on cloudinary
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
      folder: folder
    });
    
    // File has been uploaded successfull, remove from local
    fs.unlinkSync(localFilePath);
    
    return {
      url: response.secure_url,
      public_id: response.public_id,
      format: response.format,
      bytes: response.bytes
    };

  } catch (error) {
    logger.error(`Cloudinary Upload Error: ${error.message}`);
    // Remove the locally saved temporary file as the upload operation failed
    if(fs.existsSync(localFilePath)) {
        fs.unlinkSync(localFilePath);
    }
    throw new Error('Failed to upload file to Cloudinary');
  }
};

export const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  try {
    if (!publicId) return null;
    return await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  } catch (error) {
    logger.error(`Cloudinary Delete Error: ${error.message}`);
    throw new Error('Failed to delete file from Cloudinary');
  }
};
