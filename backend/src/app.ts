import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { contactRouter } from './routes/contact.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin: env.frontendUrl }));
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_request, response) => {
    response.json({ status: 'ok' });
  });
  app.use('/api/contact', contactRouter);

  app.use((_request, response) => {
    response.status(404).json({ message: 'Route not found.' });
  });

  app.use((error: unknown, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
    if (error instanceof SyntaxError) {
      response.status(400).json({ message: 'Invalid JSON request.' });
      return;
    }
    response.status(500).json({ message: 'Unexpected server error.' });
  });

  return app;
}
