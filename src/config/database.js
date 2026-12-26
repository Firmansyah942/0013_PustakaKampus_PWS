const { Sequelize } = require('sequelize');
const pg = require('pg');
require('dotenv').config();

const sslConfig = {
  ssl: {
    require: true,
    rejectUnauthorized: false,
  },
};

const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect: 'postgres',
      dialectModule: pg,
      logging: false,
      dialectOptions:
        process.env.DB_SSL === 'false' ? {} : sslConfig,
    })
  : new Sequelize(
      process.env.DB_NAME || 'pustakakampus_db',
      process.env.DB_USER || 'postgres',
      process.env.DB_PASS || '',
      {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 5432,
        dialect: 'postgres',
        dialectModule: pg,
        logging: false,
        dialectOptions:
          process.env.DB_SSL === 'true' ? sslConfig : {},
      }
    );

module.exports = sequelize;