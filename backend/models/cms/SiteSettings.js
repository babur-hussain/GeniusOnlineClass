import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema({
  version: { type: String, default: 'v1.0.0' },
  general: {
    instituteName: { type: String, required: true, default: 'Genius Online Classes' },
    tagline: String,
    logoDark: { type: mongoose.Schema.Types.ObjectId, ref: 'MediaAsset' },
    logoLight: { type: mongoose.Schema.Types.ObjectId, ref: 'MediaAsset' },
    favicon: { type: mongoose.Schema.Types.ObjectId, ref: 'MediaAsset' },
  },
  contact: {
    email: String,
    phonePrimary: String,
    phoneSecondary: String,
    whatsappNumber: String,
    address: String,
    googleMapsEmbedUrl: String
  },
  social: {
    facebook: String,
    instagram: String,
    twitter: String,
    youtube: String,
    linkedin: String
  },
  navigation: {
    header: [{
      label: String,
      path: String,
      order: Number,
      isExternal: { type: Boolean, default: false }
    }],
    footer: [{
      section: String,
      links: [{
        label: String,
        path: String
      }]
    }]
  },
  globalSeo: {
    defaultMetaTitle: String,
    defaultMetaDescription: String,
    defaultKeywords: [String],
    defaultOgImage: { type: mongoose.Schema.Types.ObjectId, ref: 'MediaAsset' },
    googleAnalyticsId: String,
    googleTagManagerId: String,
    facebookPixelId: String
  }
}, { timestamps: true });

export default mongoose.model('SiteSettings', siteSettingsSchema);
