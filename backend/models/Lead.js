import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  courseOfInterest: String,
  message: String,
  source: { type: String, default: 'Website' },
  status: {
    type: String,
    enum: ['New', 'Contacted', 'Follow Up', 'Converted', 'Lost'],
    default: 'New'
  },
  aiScore: { type: Number, min: 0, max: 100 }, // Qualified by AI
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

export default mongoose.model('Lead', leadSchema);
