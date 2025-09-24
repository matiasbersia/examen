const mysql = require('mysql2');

const connection = mysql.createPool({
    host: 'localhost',   
    port: 3309,
    user: 'root',
    password: '12345',
    database: 'UTNExamen'
});

module.exports = connection;