import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import * as mariadb from 'mariadb';
import dotenv from 'dotenv';

dotenv.config({ path: join(dirname(fileURLToPath(import.meta.url)), '../../.env') });

const pool = mariadb.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  multipleStatements: true,
});

const sqlPath = join(dirname(fileURLToPath(import.meta.url)), 'init.sql');
const sql = readFileSync(sqlPath, 'utf-8');

let conn;
try {
  conn = await pool.getConnection();
  await conn.query(sql);
  console.log('Database initialized successfully');
} catch (err) {
  console.error('Database initialization failed:', err.message);
  process.exit(1);
} finally {
  if (conn) conn.release();
  await pool.end();
}
