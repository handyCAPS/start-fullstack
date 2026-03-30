const sqlite3 = require('sqlite3').verbose();
const path = require('path');

/**
 * Database configuration and connection factory
 */
const dbPath = path.join(__dirname, '..', 'data', 'app.db');

/**
 * Get or create a database connection
 * @returns {sqlite3.Database}
 */
function getDb() {
  return new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error('Error opening database:', err.message);
    } else {
      console.log('✓ Connected to SQLite database at', dbPath);
    }
  });
}

/**
 * Execute an INSERT/UPDATE/DELETE query with prepared statements
 * @param {sqlite3.Database} db - Database connection
 * @param {string} sql - SQL query with ? placeholders
 * @param {Array} params - Query parameters
 * @returns {Promise<{id: number, changes: number}>}
 */
function run(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    const stmt = db.prepare(sql);
    stmt.run(params, function (err) {
      stmt.finalize((finalizeErr) => {
        if (err) {
          console.error('Database error:', err.message);
          reject(err);
        } else if (finalizeErr) {
          console.error('Statement finalize error:', finalizeErr.message);
          reject(finalizeErr);
        } else {
          resolve({ id: this.lastID, changes: this.changes });
        }
      });
    });
  });
}

/**
 * Execute a SELECT query returning multiple rows with prepared statements
 * @param {sqlite3.Database} db - Database connection
 * @param {string} sql - SQL query with ? placeholders
 * @param {Array} params - Query parameters
 * @returns {Promise<Array>}
 */
function all(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    const stmt = db.prepare(sql);
    stmt.all(params, (err, rows) => {
      stmt.finalize((finalizeErr) => {
        if (err) {
          console.error('Database error:', err.message);
          reject(err);
        } else if (finalizeErr) {
          console.error('Statement finalize error:', finalizeErr.message);
          reject(finalizeErr);
        } else {
          resolve(rows || []);
        }
      });
    });
  });
}

/**
 * Execute a SELECT query returning a single row with prepared statements
 * @param {sqlite3.Database} db - Database connection
 * @param {string} sql - SQL query with ? placeholders
 * @param {Array} params - Query parameters
 * @returns {Promise<Object|undefined>}
 */
function get(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    const stmt = db.prepare(sql);
    stmt.get(params, (err, row) => {
      stmt.finalize((finalizeErr) => {
        if (err) {
          console.error('Database error:', err.message);
          reject(err);
        } else if (finalizeErr) {
          console.error('Statement finalize error:', finalizeErr.message);
          reject(finalizeErr);
        } else {
          resolve(row);
        }
      });
    });
  });
}

module.exports = {
  getDb,
  run,
  all,
  get,
  dbPath,
};
