const express = require('express');
const cors = require('cors');
const { db } = require('./db/db');
require('dotenv').config();
const { readdirSync } = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(express.json());
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

// Auth routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/v1/auth', authRoutes);

// Transaction routes
const transactionRoutes = require('./routes/transactions');
app.use('/api/v1/transactions', transactionRoutes);

// Connect DB and start server
db().then(() => {
  app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
}).catch(err => console.error(err));
