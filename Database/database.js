const postgres = require('postgres');
require('dotenv').config();

const sql = postgres({
    port: 5432,
    host: 'postgresql-botalbiongestion.alwaysdata.net',
    database: 'botalbiongestion_user_database',
    username: 'botalbiongestion',
    /*host: 'localhost',
    database: 'postgres',
    username: 'postgres',*/
    password: process.env.PSQL_PASSWORD
});

module.exports = sql;