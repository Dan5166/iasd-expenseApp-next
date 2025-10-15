import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "uploads.db");

// Crear o abrir la base de datos
const db = new Database(dbPath);

// Crear tabla si no existe
db.prepare(`
  CREATE TABLE IF NOT EXISTS uploads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT NOT NULL,
    uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`).run();

export default db;
