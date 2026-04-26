import db from "../config/db.js";
import bcrypt from "bcryptjs";

// Admin login
export const adminLogin = (req, res) => {
  const { email, password } = req.body;
  
  db.query("SELECT * FROM admin WHERE email=?", [email], (err, results) => {
    if (err) {
      console.error("Admin login DB error:", err);
      return res.status(500).json({ message: "Server error. Try again later." });
    }
    if (!results || results.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const valid = bcrypt.compareSync(password, results[0].password);
    if (!valid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.status(200).json({
      message: "Login successful",
      admin: { id: results[0].id, name: results[0].name, email: results[0].email },
    });
  });
};

// Get pending items for dashboard
export const getPendingItems = (req, res) => {
  db.query(
    "SELECT * FROM items WHERE received = 0 ORDER BY created_at DESC",
    (err, results) => {
      if (err) {
        console.error("Get items error:", err);
        return res.status(500).json({ message: "Database error" });
      }
      res.json(results);
    }
  );
};

// Assign item to department/class
export const assignItem = (req, res) => {
  const { itemId, department, className } = req.body;
  
  db.query(
    "UPDATE items SET assigned_department=?, assigned_class=? WHERE id=?",
    [department, className, itemId],
    (err) => {
      if (err) {
        console.error("Assign item error:", err);
        return res.status(500).json({ message: "Database error" });
      }
      res.status(200).json({ message: "Item assigned successfully" });
    }
  );
};
