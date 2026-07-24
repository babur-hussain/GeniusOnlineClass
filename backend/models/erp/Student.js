import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  branchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  enrollmentNumber: { type: String, unique: true },
  
  academicDetails: {
    board: String,
    grade: String,
    schoolName: String
  },
  
  parentDetails: {
    fatherName: String,
    motherName: String,
    phone: String,
    email: String,
    parentUserAccount: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },

  enrollmentStatus: {
    type: String,
    enum: ['Active', 'Graduated', 'Dropped'],
    default: 'Active'
  },
  
  joiningDate: Date
}, { timestamps: true });

export default mongoose.model('Student', studentSchema);
