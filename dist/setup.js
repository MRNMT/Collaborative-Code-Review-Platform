"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const db_1 = __importDefault(require("./db"));
const runSchema = async () => {
    try {
        const schemaPath = path_1.default.join(__dirname, '..', 'schema.sql');
        const schema = fs_1.default.readFileSync(schemaPath, 'utf8');
        await db_1.default.query(schema);
        console.log('Database schema created successfully.');
    }
    catch (error) {
        console.error('Error creating schema:', error);
    }
    finally {
        db_1.default.end();
    }
};
runSchema();
