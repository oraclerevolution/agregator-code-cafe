const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'finbridge',
    password: 'postgres',
    port: 5434,
});

module.exports = pool;