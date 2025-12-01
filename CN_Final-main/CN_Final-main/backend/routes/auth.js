const express = require("express");
const router = express.Router();
const db = require("../db");
const jwt = require("jsonwebtoken");
const { SECRET } = require("../middleware/auth");

// Signup
router.post("/signup", (req, res) => {
  const { name, email, password } = req.body;
  db.query("INSERT INTO users (name,email,password) VALUES (?,?,?)", [name, email, password], (err) => {
    if (err) return res.status(400).json({ message: "Error registering user" });
    res.json({ message: "User registered successfully" });
  });
});

// Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email=? AND password=?", [email, password], (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    if (results.length === 0) return res.status(401).json({ message: "Invalid credentials" });

    const user = results[0];
    const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: "2h" });
    res.json({ token, role: user.role, name: user.name });
  });
});

module.exports = router;
