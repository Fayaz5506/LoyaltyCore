const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

const db = mysql.createConnection({
  host: "localhost",
  user: "loyaltyuser",
  password: "Loyalty@123",
  database: "loyaltycore"
});

db.connect(err => {
  if (err) throw err;
  console.log("Connected to MariaDB");
});

app.get("/", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) throw err;
    res.render("index", { students: results });
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
