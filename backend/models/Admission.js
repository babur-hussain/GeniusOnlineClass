import mongoose from 'mongoose';

const admissionSchema = new mongoose.Schema({
  studentDetails: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    dob: { type: Date, required: true },
    gender: { type: String, enum: ['M', 'F', 'Other'] }
  },
  academicDetails: {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    previousSchool: String,
    previousBoard: String
  },
  guardianDetails: {
    fatherName: String,
    motherName: String,
    guardianPhone: String
  },
  documents: {
    aadharCardUrl: String,
    marksheetUrl: String,
    photoUrl: String
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  },
  assignedCounselor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

export default mongoose.model('Admission', admissionSchema);
