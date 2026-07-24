import Razorpay from 'razorpay';
import crypto from 'crypto';
import logger from '../utils/logger.js';

class PaymentService {
  constructor() {
    this.razorpay = new Razorpay({
      key_id: process.env.VITE_RAZORPAY_KEY, // Note: Shared public key
      key_secret: process.env.RAZORPAY_SECRET
    });
  }

  async createOrder(amount, currency = 'INR', receiptId) {
    try {
      const options = {
        amount: amount * 100, // Razorpay works in smallest currency unit (paise)
        currency,
        receipt: receiptId,
        payment_capture: 1 // Auto capture
      };

      const order = await this.razorpay.orders.create(options);
      return order;
    } catch (error) {
      logger.error(`Razorpay Create Order Error: ${error}`);
      throw new Error('Failed to create payment order');
    }
  }

  verifySignature(razorpayOrderId, razorpayPaymentId, signature) {
    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_SECRET)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest('hex');

    return generatedSignature === signature;
  }
}

export const paymentService = new PaymentService();
