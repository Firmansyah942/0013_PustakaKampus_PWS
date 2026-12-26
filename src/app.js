const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();

const { sequelize } = require('./models');
const swaggerSpec = require('./docs/swagger');
const errorHandler = require('./middlewares/errorHandler');

const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const bookRoutes = require('./routes/bookRoutes');
const loanRoutes = require('./routes/loanRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Catatan: filesystem Vercel bersifat ephemeral; file lokal /uploads tidak persisten antar request
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Raw OpenAPI JSON (berguna untuk Postman / Swagger CDN)
app.get('/api-docs/swagger.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

// Swagger UI: gunakan CDN di Vercel agar CSS/JS tidak blank; lokal tetap bisa fallback
const swaggerOptions = {
  explorer: true,
  customCssUrl: 'https://unpkg.com/swagger-ui-dist@5/swagger-ui.css',
  customJs: [
    'https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js',
    'https://unpkg.com/swagger-ui-dist@5/swagger-ui-standalone-preset.js',
  ],
  swaggerOptions: {
    persistAuthorization: true,
  },
};

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerOptions));

// Health Check Endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'PustakaKampus Backend REST API is running!',
    author: 'Firmansyah (20240140013)',
    documentation: '/api-docs',
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/users', userRoutes);

// Global Error Handler
app.use(errorHandler);

// Sinkronisasi Database & Start Server (hanya saat dijalankan langsung, bukan di Vercel Serverless)
if (require.main === module) {
  const syncOptions = process.env.DB_SYNC_ALTER === 'true' ? { alter: true } : {};
  sequelize
    .sync(syncOptions)
    .then(() => {
      console.log('Database PostgreSQL tersinkronisasi.');
      app.listen(PORT, () => {
        console.log(`Server berjalan di http://localhost:${PORT}`);
        console.log(`Swagger UI tersedia di http://localhost:${PORT}/api-docs`);
      });
    })
    .catch((err) => {
      console.error('Gagal koneksi ke database:', err);
    });
}

module.exports = app;