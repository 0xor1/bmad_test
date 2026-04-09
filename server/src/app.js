import express from 'express';
import cors from 'cors';
import todosRouter from './routes/todos.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ data: { status: 'ok' } });
});

// Todo routes
app.use('/api/todos', todosRouter);

// Error handling middleware (must be last)
app.use(errorHandler);

export default app;
