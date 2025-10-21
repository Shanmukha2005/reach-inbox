import { Router } from 'express';
import emailRoutes from './emailRoutes.js';

const router = Router();
router.use('/emails', emailRoutes);

export default router;