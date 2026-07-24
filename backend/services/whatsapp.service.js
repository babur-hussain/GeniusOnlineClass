import axios from 'axios';
import logger from '../utils/logger.js';

class WhatsAppService {
  constructor() {
    this.apiUrl = process.env.WHATSAPP_API_URL; // e.g. Meta Graph API or Twilio
    this.token = process.env.WHATSAPP_TOKEN;
  }

  async sendMessage(phone, messageTemplate, variables) {
    try {
      // Placeholder for actual Meta Graph API implementation
      // const response = await axios.post(
      //   this.apiUrl,
      //   {
      //     messaging_product: "whatsapp",
      //     to: phone,
      //     type: "template",
      //     template: {
      //       name: messageTemplate,
      //       language: { code: "en_US" },
      //       components: [{ type: "body", parameters: variables }]
      //     }
      //   },
      //   { headers: { Authorization: `Bearer ${this.token}` } }
      // );
      
      logger.info(`[WhatsApp Service Mock] Message sent to ${phone}: Template ${messageTemplate}`);
      return true;
    } catch (error) {
      logger.error(`WhatsApp Error: ${error.message}`);
      return false;
    }
  }

  async sendAdmissionAlert(phone, studentName) {
    return this.sendMessage(phone, 'admission_success', [{ type: 'text', text: studentName }]);
  }
}

export const whatsappService = new WhatsAppService();
