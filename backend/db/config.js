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
 * Execute a SQL query with promise wrapper
 * @param {sqlite3.Database} db - Database connection
 * @param {string} sql - SQL query
 * @param {Array} params - Query parameters
 * @returns {Promise<any>}
 */
function run(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) {
        console.error('Database error:', err.message);
        reject(err);
      } else {
        resolve({ id: this.lastID, changes: this.changes });
      }
    });
  });
}

/**
 * Execute a SELECT query with promise wrapper
 * @param {sqlite3.Database} db - Database connection
 * @param {string} sql - SQL query
 * @param {Array} params - Query parameters
 * @returns {Promise<Array>}
 */
function all(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) {
        console.error('Database error:', err.message);
        reject(err);
      } else {
        resolve(rows || []);
      }
    });
  });
}

/**
 * Execute a SELECT query expecting a single row
 * @param {sqlite3.Database} db - Database connection
 * @param {string} sql - SQL query
 * @param {Array} params - Query parameters
 * @returns {Promise<Object|undefined>}
 */
function get(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) {
        console.error('Database error:', err.message);
        reject(err);
      } else {
        resolve(row);
      }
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
