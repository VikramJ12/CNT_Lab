const express = require("express");
const router = express.Router();
const db = require("../db");
const { auth } = require("../middleware/auth");

// Get all books
router.get("/", (req, res) => {
  db.query("SELECT * FROM books", (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching books" });
    res.json(results);
  });
});

// Add a book (Admin only)
router.post("/", auth, (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const { title, author, price, description, image } = req.body;
  db.query("INSERT INTO books (title, author, price, description, image) VALUES (?,?,?,?,?)",
    [title, author, price, description, image],
    (err) => {
      if (err) return res.status(500).json({ message: "Error adding book" });
      res.json({ message: "Book added" });
    });
});

// Delete book
router.delete("/:id", auth, (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  db.query("DELETE FROM books WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error deleting book" });
    res.json({ message: "Book deleted" });
  });
});

// Edit book
router.put("/:id", auth, (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const { title, author, price, description, image } = req.body;
  db.query("UPDATE books SET title=?, author=?, price=?, description=?, image=? WHERE id=?",
    [title, author, price, description, image, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ message: "Error updating book" });
      res.json({ message: "Book updated" });
    });
});

module.exports = router;
