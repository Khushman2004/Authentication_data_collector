import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:3000'
  ],
  credentials: true,
}));
app.use(express.json());

import participantRoutes from './routes/participant';
import experimentRoutes from './routes/experiment';
import webauthnRoutes from './routes/webauthn';
import questionnaireRoutes from './routes/questionnaire';

app.use('/api/participants', participantRoutes);
app.use('/api/experiments', experimentRoutes);
app.use('/api/webauthn', webauthnRoutes);
app.use('/api/questionnaire', questionnaireRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
