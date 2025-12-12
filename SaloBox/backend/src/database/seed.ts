import { db } from './db';
import bcrypt from 'bcryptjs';
import logger from '../utils/logger';

async function seed() {
  try {
    logger.info('Starting database seeding...');

    // Create demo users
    const hashedPassword = await bcrypt.hash('demo123', 10);

    await db.query(`
      INSERT INTO users (email, username, password_hash, full_name)
      VALUES 
        ('demo@salobox.com', 'demo', $1, 'Demo User'),
        ('john@salobox.com', 'john_doe', $1, 'John Doe'),
        ('jane@salobox.com', 'jane_smith', $1, 'Jane Smith')
      ON CONFLICT (email) DO NOTHING
    `, [hashedPassword]);

    logger.info('Demo users created');

    logger.info('Database seeding completed successfully');
    process.exit(0);
  } catch (error) {
    logger.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
