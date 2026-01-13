import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import 'dotenv/config';
import routes from '../routes';
import { db } from './database';

const app: Express = express();
const PORT: number = parseInt(process.env.PORT || '3000', 10);

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', routes);

// Health check
app.get('/health', (req: Request, res: Response): void => {
  res.json({ status: 'Backend Dragon Ball Library is running!' });
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction): void => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: err.message,
  });
});

// Initialize database and start server
const startServer = async (): Promise<void> => {
  try {
    await db.sequelize.authenticate();
    console.log('✓ Database connection established successfully');

    await db.sequelize.sync({ alter: false });
    console.log('✓ Database models synchronized');

    app.listen(PORT, (): void => {
      console.log(`✓ Server running on http://localhost:${PORT}`);
      console.log(`✓ Health check: http://localhost:${PORT}/health`);
      console.log(`✓ API endpoints available at http://localhost:${PORT}/api`);
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('✗ Error starting server:', errorMessage);
    process.exit(1);
  }
};

startServer();

export default app;
