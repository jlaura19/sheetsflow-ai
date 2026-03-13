import { Express, Request, Response } from 'express';
import logger from '../utils/logger';

export const setupErrorHandling = (app: Express) => {
  // 404 handler
  app.use((req: Request, res: Response) => {
    logger.warn(`404 - Route not found: ${req.method} ${req.path}`);
    res.status(404).json({
      error: 'Not found',
      path: req.path,
    });
  });

  // Global error handler
  app.use((error: any, req: Request, res: Response, next: any) => {
    const status = error.status || error.statusCode || 500;
    const message = error.message || 'Internal server error';

    logger.error(
      {
        error: error,
        method: req.method,
        path: req.path,
        status,
      },
      'Request error'
    );

    res.status(status).json({
      error: message,
      status,
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
    });
  });
};
