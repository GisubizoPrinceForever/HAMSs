const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "hospital"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed");
  } else {
    console.log("Connected to MySQL");
  }
});

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});