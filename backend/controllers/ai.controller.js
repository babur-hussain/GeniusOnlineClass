import { aiService } from '../services/ai.service.js';

export const askFAQBot = async (req, res, next) => {
  try {
    const { question } = req.body;
    
    if (!question) {
      return res.status(400).json({ success: false, message: 'Question is required' });
    }

    const answer = await aiService.answerFAQ(question);

    res.status(200).json({
      success: true,
      data: { answer }
    });
  } catch (error) {
    next(error);
  }
};
