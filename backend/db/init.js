const { getDb, run } = require('./config');
const { DB_KEY } = require('./db-constants');

/**
 * Schema definition for all tables
 */
const SCHEMA = {
  categories: `
    CREATE TABLE IF NOT EXISTS ${DB_KEY.categories} (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      display_order INTEGER DEFAULT 0,
      excludeFromBestof BOLEAN DEFAULT 0
    )
  `,

  //   links: `
  //     CREATE TABLE IF NOT EXISTS links (
  //       id INTEGER PRIMARY KEY AUTOINCREMENT,
  //       category_id INTEGER NOT NULL,
  //       name TEXT NOT NULL,
  //       url TEXT NOT NULL,
  //       imageUrl TEXT,
  //       description TEXT,
  //       created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  //       updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  //       FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
  //     )
  //   `,

  //   uploads: `
  //     CREATE TABLE IF NOT EXISTS uploads (
  //       id INTEGER PRIMARY KEY AUTOINCREMENT,
  //       filename TEXT NOT NULL,
  //       original_filename TEXT NOT NULL,
  //       file_path TEXT NOT NULL,
  //       file_size INTEGER,
  //       mime_type TEXT,
  //       uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP
  //     )
  //   `,
};

/**
 * Initialize database schema
 * @returns {Promise<void>}
 */
async function initializeDatabase() {
  const db = getDb();

  try {
    console.log('🗄️  Initializing database schema...');

    for (const [tableName, createTableSql] of Object.entries(SCHEMA)) {
      await run(db, createTableSql);
      console.log(`✓ Table '${tableName}' ready`);
    }

    console.log('✓ Database schema initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error.message);
    throw error;
  } finally {
    db.close(() => {
      console.log('Database connection closed');
    });
  }
}

module.exports = {
  initializeDatabase,
  SCHEMA,
};
