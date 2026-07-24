import nodemailer from 'nodemailer';
import logger from '../utils/logger.js';

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }

  async sendEmail({ to, subject, html }) {
    try {
      const info = await this.transporter.sendMail({
        from: `"${process.env.APP_NAME}" <${process.env.EMAIL_FROM}>`,
        to,
        subject,
        html
      });
      logger.info(`Email sent: ${info.messageId}`);
      return true;
    } catch (error) {
      logger.error(`Email Error: ${error.message}`);
      return false;
    }
  }

  async sendAdmissionConfirmation(user, courseName) {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #2563EB;">Welcome to Genius Online Classes!</h2>
        <p>Dear ${user.name},</p>
        <p>We are thrilled to confirm your admission to the <strong>${courseName}</strong> program.</p>
        <p>Your portal credentials will be shared shortly. Get ready to transform your dreams into success.</p>
        <br/>
        <p>Best Regards,</p>
        <p><strong>The Genius Team</strong></p>
      </div>
    `;
    return this.sendEmail({ to: user.email, subject: 'Admission Confirmed - Welcome to Genius!', html });
  }

  async sendPaymentReceipt(user, amount, txnId) {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #10B981;">Payment Successful</h2>
        <p>Dear ${user.name},</p>
        <p>We have received your payment of <strong>₹${amount}</strong>.</p>
        <p>Transaction ID: ${txnId}</p>
        <p>You can download your official invoice from the student portal.</p>
      </div>
    `;
    return this.sendEmail({ to: user.email, subject: 'Payment Receipt - Genius Classes', html });
  }
}

export const emailService = new EmailService();
