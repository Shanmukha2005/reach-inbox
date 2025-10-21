import express from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import apiRoutes from './api/routes.js';
import { initializeImap } from './services/imapService.js';
import { setupIndex } from './services/elasticsearchService.js';

const app = express();

app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());
app.use('/api', apiRoutes);
const startServer = async () => {
  await setupIndex();
  app.listen(config.port, () => {
    console.log(`🚀 Backend server running on http://localhost:${config.port}`);
    initializeImap();
  });
};
startServer();