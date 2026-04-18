const mysql = require('mysql2/promise');
const fs = require('fs');
require('dotenv').config();

async function runSchema() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            multipleStatements: true
        });

        console.log('Connected to MySQL server.');

        const sql = fs.readFileSync('schema.sql', 'utf8');
        await connection.query(sql);
        console.log('Schema imported successfully.');
        process.exit(0);
    } catch (err) {
        console.error('Error importing schema:', err);
        process.exit(1);
    }
}
runSchema();
