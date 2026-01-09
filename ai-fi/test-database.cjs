#!/usr/bin/env node

// Quick test to verify AI-Fi database connection

require('dotenv').config();

console.log('🧪 Testing AI-Fi Database Connection\n');
console.log('Environment:');
console.log('- AI_FI_DATABASE_URL:', process.env.AI_FI_DATABASE_URL ? '✅ Set' : '❌ Not set');
console.log('- DATABASE_URL:', process.env.DATABASE_URL ? '✅ Set' : '❌ Not set');
console.log('');

const { pool } = require('./services/aiFiDb.cjs');

if (!pool) {
    console.log('❌ Database pool not initialized');
    console.log('Make sure AI_FI_DATABASE_URL is set in .env file');
    process.exit(1);
}

// Wait a bit for schema initialization
setTimeout(async () => {
    try {
        const result = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_name LIKE 'ai_fi_%' 
      ORDER BY table_name
    `);

        console.log('✅ Database tables:');
        result.rows.forEach(row => {
            console.log(`   - ${row.table_name}`);
        });

        console.log('');
        console.log('🎉 Database is ready!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error querying database:', error.message);
        process.exit(1);
    }
}, 3000);
