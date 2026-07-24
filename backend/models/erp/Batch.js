import mongoose from 'mongoose';

const batchSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g. "Pioneer JEE Batch 1"
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  
  // Multi-tenancy: Batch is strictly tied to one specific physical branch
  branchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  
  faculty: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // Only users with role 'faculty'
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // Only users with role 'student'
  
  schedule: {
    startDate: Date,
    endDate: Date,
    timing: String, // e.g. "MWF 4:00 PM - 7:00 PM"
  },
  
  capacity: { type: Number, default: 50 },
  status: { type: String, enum: ['Upcoming', 'Ongoing', 'Completed'], default: 'Upcoming' }
}, { timestamps: true });

export default mongoose.model('Batch', batchSchema);
