import { Sequelize } from "sequelize";
import "dotenv/config";

const dbUrl = process.env.POSTGRES_URL || process.env.DATABASE_URL;
if (!dbUrl) {
  throw new Error(
    "Missing database URL. Set POSTGRES_URL or DATABASE_URL in your .env file (copy EXAMPLE.env to .env and configure it).",
  );
}

const sequelize = new Sequelize(dbUrl, {
  dialect: "postgres",
  logging: false, // Set to console.log to see SQL queries
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

export default sequelize;
