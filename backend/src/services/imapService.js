import Imap from 'node-imap';
import { simpleParser } from 'mailparser';
import { config } from '../config/index.js';
import { indexEmail } from './elasticsearchService.js';
import { categorizeEmail } from './aiService.js';

export function initializeImap() {
  config.accounts.forEach(account => connectToImap(account));
}

function connectToImap(account) {
  const imap = new Imap(account);

  imap.once('ready', () => {
    console.log(`IMAP connection ready for ${account.user}`);
    openInbox(imap, account.id);
  });

  imap.once('error', (err) => {
    console.error(`IMAP Error for ${account.user}:`, err.message);
  });

  imap.once('end', () => {
    console.log(`IMAP connection ended for ${account.user}. Reconnecting...`);
  });

  imap.connect();
}

function openInbox(imap, accountId) {
  imap.openBox('INBOX', false, (err, box) => {
    if (err) throw err;
    console.log(`Inbox opened for account ${accountId}. Total messages: ${box.messages.total}`);
    imap.on('mail', () => {
      console.log(`New mail received for account ${accountId}`);
      const f = imap.seq.fetch(`${box.messages.total}:*`, { bodies: '' });
      
      f.on('message', (msg) => {
        msg.on('body', (stream) => {
          simpleParser(stream, async (err, parsed) => {
            if (err) {
              console.error('Error parsing email:', err);
              return;
            }
            const emailDocument = {
              id: parsed.messageId,
              accountId: accountId,
              folder: 'INBOX',
              subject: parsed.subject,
              body: parsed.text,
              from: parsed.from.text,
              to: parsed.to.text,
              date: parsed.date,
              indexedAt: new Date(),
            };
            await processNewEmail(emailDocument);
          });
        });
      });
    });
  });
}

async function processNewEmail(email) {
  await indexEmail(email);
  await categorizeEmail(email);
}