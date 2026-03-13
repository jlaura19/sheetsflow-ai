import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';
import analyzeRoutes from './routes/analyze';
import { authenticate } from './middleware/auth';
import { createRateLimiter } from './middleware/rateLimiter';
import { setupErrorHandling } from './middleware/errorHandler';
import logger from './utils/logger';

const app = express();
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Middleware
app.use(pinoHttp({ logger }));
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(createRateLimiter());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/analyze', analyzeRoutes);

// Error handling
setupErrorHandling(app);

// Start server
app.listen(PORT, () => {
  logger.info(
    `🚀 Server running on http://localhost:${PORT} (${NODE_ENV} mode)`
  );
});
