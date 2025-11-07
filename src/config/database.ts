import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: 'system',
    port: parseInt(process.env.DB_PORT || "5432")
});

export const query = (text: string, params?: any[]) => pool.query(text, params);

export const connectToDatabase = async () => {
    try {
        const client = await pool.connect();
        console.log("Database connected successfully!");
        client.release(); // Release the client back to the pool
    } catch (error) {
        console.error("Database connection error:", error);
        process.exit(1); // Exit the process if unable to connect to the database
    }
};
