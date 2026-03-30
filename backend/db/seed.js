#!/usr/bin/env node

/**
 * Database initialization script
 * Run with: node db/seed.js
 */

const { initializeDatabase } = require('./init');

initializeDatabase()
  .then(() => {
    console.log('✓ Database setup complete!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('✗ Database initialization failed:', error.message);
    process.exit(1);
  });
