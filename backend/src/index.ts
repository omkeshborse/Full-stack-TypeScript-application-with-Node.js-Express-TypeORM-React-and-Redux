import express from 'express';
import cors from 'cors';
import 'reflect-metadata';
import { initializeDatabase } from './config/database';
import { contextMiddleware } from './middleware/context';
import { errorHandler } from './middleware/errorHandler';
import userRoutes from './routes/userRoutes';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use(contextMiddleware);

app.use('/api', userRoutes);

app.use(errorHandler);

const startServer = async () => {
  try {
    await initializeDatabase();
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start the server:", error);
    process.exit(1);
  }
};

startServer();
