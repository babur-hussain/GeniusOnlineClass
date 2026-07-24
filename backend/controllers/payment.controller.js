import { paymentService } from '../services/payment.service.js';
// import { emailService } from '../services/email.service.js';
import logger from '../utils/logger.js';

export const checkout = async (req, res, next) => {
  try {
    const { amount, courseId, type = "fee" } = req.body;
    
    // 1. Generate unique receipt ID
    const receiptId = `rcpt_${Date.now()}`;
    
    // 2. Create order in Razorpay
    const order = await paymentService.createOrder(amount, 'INR', receiptId);
    
    // 3. (Optional) Save pending transaction in DB
    
    res.status(200).json({
      success: true,
      data: {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency
      }
    });
  } catch (error) {
    next(error);
  }
};

export const verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, studentId } = req.body;

    const isValid = paymentService.verifySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);

    if (isValid) {
      // 1. Update Transaction status in DB to "SUCCESS"
      // 2. Generate Invoice / PDF
      // 3. Send WhatsApp and Email
      
      // await emailService.sendPaymentSuccess(studentEmail, invoicePdf);

      res.status(200).json({
        success: true,
        message: 'Payment verified successfully',
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Invalid signature',
      });
    }
  } catch (error) {
    next(error);
  }
};
