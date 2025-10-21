import { GoogleGenerativeAI } from '@google/generative-ai';
import { config } from '../config/index.js';
import { sendNotifications } from './integrationService.js';

const genAI = new GoogleGenerativeAI(config.gemini.apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });
export async function categorizeEmail(email) {
  try {
    const prompt = `Classify this email into ONE of the following categories: Interested, Meeting Booked, Not Interested, Spam, Out of Office. Email Body: "${email.body}"`;
    const result = await model.generateContent(prompt);
    const category = result.response.text().trim();

    console.log(`Email ${email.id} categorized as: ${category}`);
    if (category === 'Interested') {
      await sendNotifications(email);
    }
    return category;
  } catch (error) {
    console.error('Error categorizing email:', error);
  }
}
export async function suggestReply(email) {
  console.log(`Generating reply for: ${email.subject}`);
  return `Thank you for your email about "${email.subject}". This is an AI-generated placeholder reply.`;
}