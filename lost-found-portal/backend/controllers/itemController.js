import db from "../config/db.js";
import multer from "multer";

const storage = multer.diskStorage({
  destination: "backend/uploads/",
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

export const upload = multer({ storage });

// Get all items
export const getItems = (req, res) => {
  db.query("SELECT * FROM items ORDER BY created_at DESC", (err, results) => {
    if (err) {
      console.error("Database fetch error:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
};

// Add new item
export const addItem = (req, res) => {
  const { name, description, type, contactNumber, userId } = req.body;
  const image = req.file ? req.file.filename : null;

  if (!name || !description || !type || !userId || !contactNumber) {
    return res.status(400).json({ message: "All fields are required" });
  }

  db.query(
    "INSERT INTO items (name, description, type, contact_number, user_id, image) VALUES (?, ?, ?, ?, ?, ?)",
    [name, description, type, contactNumber, userId, image],
    (err) => {
      if (err) {
        console.error("Add item error:", err);
        return res.status(500).json({ message: "Database error while adding item" });
      }
      res.status(201).json({ message: "Item added successfully" });
    }
  );
};

// Delete item
export const deleteItem = (req, res) => {
  const { id } = req.params;
  
  db.query("DELETE FROM items WHERE id = ?", [id], (err) => {
    if (err) {
      console.error("Delete error:", err);
      return res.status(500).json({ message: "Database error while deleting item" });
    }
    res.status(200).json({ message: "Item deleted successfully" });
  });
};
