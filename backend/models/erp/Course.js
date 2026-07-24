import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  code: { type: String, required: true }, // e.g. "JEE-ADV-2026"
  description: String,
  category: { type: String, enum: ['JEE', 'NEET', 'Foundation', 'Boards'] },
  
  // Multi-tenancy: Which branches offer this course?
  branches: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Branch' }],
  
  // Base Fee (Can be overridden by branch level discounts)
  baseFee: { type: Number, required: true },
  durationMonths: Number,
  
  thumbnail: { type: mongoose.Schema.Types.ObjectId, ref: 'MediaAsset' },
  status: { type: String, enum: ['Active', 'Archived', 'Draft'], default: 'Active' }
}, { timestamps: true });

export default mongoose.model('Course', courseSchema);
