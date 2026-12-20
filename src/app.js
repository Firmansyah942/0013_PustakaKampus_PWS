const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');

// Endpoint JSON spec untuk verifikasi & pemuatan Swagger UI di serverless
app.get('/api-docs.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.status(200).json(swaggerSpec);
});

const swaggerUiOptions = {
  explorer: true,
  customCssUrl: 'https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui.css',
  customJs: [
    'https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui-bundle.js',
    'https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui-standalone-preset.js',
  ],
  swaggerOptions: {
    url: '/api-docs.json',
    persistAuthorization: true,
  },
};

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));