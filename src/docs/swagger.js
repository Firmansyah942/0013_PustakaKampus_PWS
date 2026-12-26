const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'PustakaKampus REST API - Pengembangan Web Service',
      version: '1.0.0',
      description:
        'Dokumentasi REST API E-Library & Peminjaman Buku Perpustakaan Kampus (NIM: 20240140013 - Firmansyah)',
    },
    servers: [
      {
        url: 'https://0013-pustaka-kampus-pws-qqzo.vercel.app',
        description: 'Production Vercel Deployment',
      },
      {
        url: 'http://localhost:3000',
        description: 'Local Development Server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: [path.join(__dirname, '../routes/*.js')],
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = swaggerSpec;