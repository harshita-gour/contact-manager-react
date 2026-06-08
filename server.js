const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "contactdb"
});

db.connect((error) => {
  if (error) {
    console.log("Database connection failed");
    console.log(error);
  } else {
    console.log("Database connected successfully");
  }
});

app.get("/contacts", (req, res) => {
  db.query("SELECT * FROM contacts", (error, result) => {
    if (error) {
      res.send(error);
    } else {
      res.send(result);
    }
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});