import { config } from '../config/index.js';

export async function sendNotifications(email) {
  const { slackWebhookUrl, webhookSiteUrl } = config.integrations;

  if (slackWebhookUrl) {
    try {
      await fetch(slackWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `New "Interested" lead!\nSubject: ${email.subject}\nFrom: ${email.from}`,
        }),
      });
      console.log('Slack notification sent.');
    } catch (error) {
      console.error('Failed to send Slack notification:', error);
    }
  }
}