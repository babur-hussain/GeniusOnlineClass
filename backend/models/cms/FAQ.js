import mongoose from 'mongoose';

const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['General', 'Admissions', 'Courses', 'Fees', 'Technical'],
    required: true,
    default: 'General'
  },
  order: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['Draft', 'Published', 'Archived'],
    default: 'Published'
  }
}, { timestamps: true });

faqSchema.index({ category: 1, order: 1 });

export default mongoose.model('FAQ', faqSchema);
