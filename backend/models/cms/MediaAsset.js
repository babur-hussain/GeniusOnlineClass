import mongoose from 'mongoose';

const mediaAssetSchema = new mongoose.Schema({
  title: { type: String, required: true },
  publicId: { type: String, required: true, unique: true }, // Cloudinary Public ID
  url: { type: String, required: true },
  format: { type: String }, // e.g., 'jpg', 'pdf', 'mp4'
  resourceType: { type: String, enum: ['image', 'video', 'raw'], required: true }, // Cloudinary resource type
  bytes: { type: Number },
  folder: { type: String, default: 'general' },
  tags: [{ type: String }],
  altText: { type: String }, // For SEO & Accessibility
  dimensions: {
    width: Number,
    height: Number
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

// Create indexes for efficient searching
mediaAssetSchema.index({ tags: 1, folder: 1 });
mediaAssetSchema.index({ title: 'text', altText: 'text' });

export default mongoose.model('MediaAsset', mediaAssetSchema);
