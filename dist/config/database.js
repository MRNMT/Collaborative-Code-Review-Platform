"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectToDatabase = exports.query = void 0;
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const pool = new pg_1.Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: parseInt(process.env.DB_PORT || "5432")
});
const query = (text, params) => pool.query(text, params);
exports.query = query;
const connectToDatabase = async () => {
    try {
        const client = await pool.connect();
        console.log("Database connected successfully!");
        client.release(); // Release the client back to the pool
    }
    catch (error) {
        console.error("Database connection error:", error);
        process.exit(1); // Exit the process if unable to connect to the database
    }
};
exports.connectToDatabase = connectToDatabase;
