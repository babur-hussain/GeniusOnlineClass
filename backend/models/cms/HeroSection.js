import mongoose from 'mongoose';

const baseCMSSchemaOptions = {
  status: {
    type: String,
    enum: ['Draft', 'Published', 'Archived', 'Soft-Deleted'],
    default: 'Draft'
  },
  publishAt: { type: Date },
  expireAt: { type: Date },
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String],
    canonicalUrl: String,
    ogImage: { type: mongoose.Schema.Types.ObjectId, ref: 'MediaAsset' }
  }
};

const heroSectionSchema = new mongoose.Schema({
  page: { type: String, required: true, unique: true, index: true }, // e.g., 'home', 'courses', 'results'
  heading: { type: String, required: true },
  subtitle: { type: String },
  background: {
    type: { type: String, enum: ['color', 'gradient', 'image', 'video'], default: 'gradient' },
    value: String, // CSS value or media URL
    media: { type: mongoose.Schema.Types.ObjectId, ref: 'MediaAsset' }
  },
  primaryButton: {
    label: String,
    link: String,
    visible: { type: Boolean, default: true }
  },
  secondaryButton: {
    label: String,
    link: String,
    visible: { type: Boolean, default: false }
  },
  stats: [{
    label: String,
    value: String,
    icon: String
  }],
  floatingElements: [{
    image: { type: mongoose.Schema.Types.ObjectId, ref: 'MediaAsset' },
    position: String // e.g., 'top-right'
  }],
  ...baseCMSSchemaOptions
}, { timestamps: true });

export default mongoose.model('HeroSection', heroSectionSchema);
