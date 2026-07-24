import Lead from '../models/Lead.js';
import { emailService } from '../services/email.service.js';
import { aiService } from '../services/ai.service.js';

export const submitEnquiry = async (req, res, next) => {
  try {
    const { name, email, phone, courseOfInterest, message } = req.body;

    // 1. Optional: AI Lead Qualification
    const aiScore = await aiService.qualifyLead(message);

    // 2. Save Lead to CRM
    const newLead = await Lead.create({
      name,
      email,
      phone,
      courseOfInterest,
      message,
      aiScore
    });

    // 3. Auto-reply Email
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px;">
        <h3 style="color: #2563EB;">Thank you for contacting Genius Classes!</h3>
        <p>Hi ${name},</p>
        <p>We have received your enquiry regarding <strong>${courseOfInterest}</strong>. One of our expert counsellors will contact you shortly at ${phone}.</p>
      </div>
    `;
    await emailService.sendEmail({ to: email, subject: 'We received your enquiry - Genius Classes', html });

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: newLead
    });
  } catch (error) {
    next(error);
  }
};
