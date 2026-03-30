const { getDb, get, all, run } = require('./config');
const { DB_KEY } = require('./db-constants');

async function addCategory(category) {
  const db = getDb();
  const query = `INSERT into ${DB_KEY.categories} (name, display_order, excludeFromBestof) VALUES (?, ?, ?)`;
  const values = [category.name, category.order, category.excludeFromBestof];
  const result = await run(db, query, values);
  console.log('result of adding', result);
}

async function getCategories() {
  const db = getDb();
  const query = `SELECT * FROM ${DB_KEY.categories}`;
  const result = await all(db, query);
  console.log('result', result);
  return result;
}

module.exports = { addCategory, getCategories };
