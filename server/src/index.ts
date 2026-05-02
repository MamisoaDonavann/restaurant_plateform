// server/src/index.ts
import express from 'express';
import cors from 'cors';
import menuRoutes from './routes/menu.routes';

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares globaux
app.use(cors());
app.use(express.json());

// Route de santé
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Montage des routes du menu sous le préfixe /api/menu
app.use('/api/menu', menuRoutes);

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});
