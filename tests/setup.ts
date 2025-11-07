import dotenv from 'dotenv';
dotenv.config();

process.env.NODE_ENV = 'test';
// Use the same database for tests - don't override
