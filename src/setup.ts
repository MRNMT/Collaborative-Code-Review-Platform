import fs from 'fs';
import path from 'path';
import { query } from './config/database';

const runSchema = async () => {
  try {
    const schemaPath = path.join(__dirname, '..', 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    await query(schema);
    console.log('Database schema created successfully.');
  } catch (error) {
    console.error('Error creating schema:', error);
  }
};

runSchema();
