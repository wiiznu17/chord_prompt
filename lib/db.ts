// import { Sequelize } from 'sequelize';
// import * as dotenv from 'dotenv';
// dotenv.config({ path: '/../.env.local' });
import { Sequelize } from "sequelize";
import * as dotenv from 'dotenv';
// import test from "node:test";
import mysql2 from 'mysql2';
dotenv.config({ path: '.env.local' });


export const sequelize = new Sequelize(
  {
    host: process.env.DB_HOST,
    username: process.env.DB_USER,
    password:process.env.DB_PASS,
    database: process.env.DB_NAME,
    dialect: 'mysql',
    dialectModule: mysql2,
    benchmark: true
  }
);

export async function checkDatabaseConnection(): Promise<void> {
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    throw error; // Re-throw the error if needed
  }
}

(async () => {
  await checkDatabaseConnection();
})();