import Admission from '../models/Admission.js';
import { uploadToCloudinary } from '../services/upload.service.js';
import { emailService } from '../services/email.service.js';
import { whatsappService } from '../services/whatsapp.service.js';
// import { firebaseService } from '../services/firebase.service.js';
import logger from '../utils/logger.js';

export const submitAdmission = async (req, res, next) => {
  try {
    const { studentDetails, academicDetails, guardianDetails } = req.body;
    
    // Parse JSON strings from FormData if necessary
    const sDetails = typeof studentDetails === 'string' ? JSON.parse(studentDetails) : studentDetails;
    const aDetails = typeof academicDetails === 'string' ? JSON.parse(academicDetails) : academicDetails;
    const gDetails = typeof guardianDetails === 'string' ? JSON.parse(guardianDetails) : guardianDetails;

    const newAdmission = new Admission({
      studentDetails: sDetails,
      academicDetails: aDetails,
      guardianDetails: gDetails,
      documents: {}
    });

    // 1. Upload Documents to Cloudinary
    if (req.files) {
      if (req.files.photo) {
        const result = await uploadToCloudinary(req.files.photo[0].path, 'admissions/photos');
        newAdmission.documents.photoUrl = result?.url;
      }
      if (req.files.aadhar) {
        const result = await uploadToCloudinary(req.files.aadhar[0].path, 'admissions/docs');
        newAdmission.documents.aadharCardUrl = result?.url;
      }
    }

    // 2. Save to Database
    await newAdmission.save();

    // 3. Send Email Confirmation
    await emailService.sendAdmissionConfirmation(
      { name: sDetails.firstName, email: sDetails.email }, 
      aDetails.course || 'Selected Program'
    );

    // 4. Send WhatsApp Alert
    await whatsappService.sendAdmissionAlert(sDetails.phone, sDetails.firstName);

    // 5. Notify Admin (FCM placeholder)
    // await firebaseService.sendPushNotification(adminToken, "New Admission", `${sDetails.firstName} applied.`);

    res.status(201).json({
      success: true,
      message: 'Admission submitted successfully',
      data: newAdmission
    });
  } catch (error) {
    logger.error(`Admission Submit Error: ${error.message}`);
    next(error);
  }
};
