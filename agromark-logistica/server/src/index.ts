import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Agromark API is running' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Optimization endpoint (placeholder for the complex calculation logic)
app.post('/api/optimize-routes', (req, res) => {
  const { asignaciones } = req.body;
  // TODO: Move the optimization logic here
  res.json({ message: 'Optimization logic to be implemented', data: [] });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
