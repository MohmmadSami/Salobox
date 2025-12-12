"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = require("./db");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const logger_1 = __importDefault(require("../utils/logger"));
async function seed() {
    try {
        logger_1.default.info('Starting database seeding...');
        // Create demo users
        const hashedPassword = await bcryptjs_1.default.hash('demo123', 10);
        await db_1.db.query(`
      INSERT INTO users (email, username, password_hash, full_name)
      VALUES 
        ('demo@salobox.com', 'demo', $1, 'Demo User'),
        ('john@salobox.com', 'john_doe', $1, 'John Doe'),
        ('jane@salobox.com', 'jane_smith', $1, 'Jane Smith')
      ON CONFLICT (email) DO NOTHING
    `, [hashedPassword]);
        logger_1.default.info('Demo users created');
        logger_1.default.info('Database seeding completed successfully');
        process.exit(0);
    }
    catch (error) {
        logger_1.default.error('Seeding failed:', error);
        process.exit(1);
    }
}
seed();
//# sourceMappingURL=seed.js.map