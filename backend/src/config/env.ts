import Joi from 'joi';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.join(__dirname, '../../.env') });

const envSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.string().default('4000'),
  DATABASE_URL: Joi.string().required(),
  JWT_SECRET: Joi.string().required(),
  FRONTEND_URL: Joi.string().default('http://localhost:5173'),
}).unknown();

const { error, value: env } = envSchema.validate(process.env);

if (error) {
  console.error('Invalid environment variables:', error.message);
  process.exit(1);
}

export { env };
