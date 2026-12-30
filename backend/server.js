require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conectarDB = require('./src/config/db');
const rescateRoutes = require('./src/routes/rescateRoutes');

const app = express();

// Conectar a MongoDB Atlas
conectarDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas principales
app.get('/', (req, res) => {
  res.json({ mensaje: 'API REST - Sistema de Control de Rescate funcionando' });
});
app.use('/rescates', rescateRoutes);

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});