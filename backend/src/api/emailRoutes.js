import { Router } from 'express';
import { searchEmails, getEmailById } from '../services/elasticsearchService.js';
import { suggestReply } from '../services/aiService.js';

const router = Router();
router.get('/search', async (req, res) => {
  try {
    const { q, accountId, folder } = req.query;
    const results = await searchEmails(q, { accountId, folder });
    res.json({ emails: results });
  } catch (error) {
    console.error('Search API Error:', error);
    res.status(500).json({ message: 'Failed to search emails.' });
  }
});

router.post('/:id/suggest-reply', async (req, res) => {
  try {
    const { id } = req.params;
    const email = await getEmailById(id);
    if (!email) {
      return res.status(404).json({ message: 'Email not found.' });
    }
    
    const reply = await suggestReply(email);
    res.json({ suggestion: reply });
  } catch (error) {
    console.error('Suggest Reply API Error:', error);
    res.status(500).json({ message: 'Failed to generate reply.' });
  }
});

export default router;