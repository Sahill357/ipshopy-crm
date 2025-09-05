// const mysql = require('mysql2');
const mysql = require('mysql2/promise'); 
require('dotenv').config();
const dbInfo = {
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASS,
  database: process.env.MYSQL_DB
};
const pool = mysql.createPool(dbInfo);
// module.exports = conn;
module.exports = pool;

