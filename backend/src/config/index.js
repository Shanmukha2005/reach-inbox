import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 3001,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',

  elasticsearch: {
    node: process.env.ELASTICSEARCH_NODE || 'http://localhost:9200',
    indexName: 'emails',
  },
  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
  },
  integrations: {
    slackWebhookUrl: process.env.SLACK_WEBHOOK_URL,
    webhookSiteUrl: process.env.WEBHOOK_SITE_URL,
  },
  accounts: [
    {
      id: 'account_1',
      user: process.env.IMAP_USER_1,
      password: process.env.IMAP_PASSWORD_1,
      host: process.env.IMAP_HOST_1,
      port: 993,
      tls: true,
    },
  ],
};