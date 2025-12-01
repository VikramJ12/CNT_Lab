const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "aRHN@1792", 
  database: "bookstore",
});

db.connect((err) => {
  if (err) throw err;
  console.log("DB Connected");
});

module.exports = db;
