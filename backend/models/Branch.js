import mongoose from 'mongoose';

const branchSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g. "Delhi Main Campus"
  code: { type: String, required: true, unique: true }, // e.g. "DEL-01"
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String
  },
  contact: {
    email: String,
    phone: String
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Under Construction'],
    default: 'Active'
  },
  features: [{ type: String }], // e.g. ['Hostel', 'Library', 'AC Classrooms']
  establishedYear: Number
}, { timestamps: true });

export default mongoose.model('Branch', branchSchema);
