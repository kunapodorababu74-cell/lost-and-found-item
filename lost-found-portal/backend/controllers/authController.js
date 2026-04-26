import db from "../config/db.js";
import bcrypt from "bcryptjs";

// User registration
export const registerUser = (req, res) => {
  const { name, email, password } = req.body;

  console.log("Registration attempt:", { name, email }); // Debug log

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  // Check if email already exists
  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (err) {
      console.error("SELECT error during registration:", err);
      return res.status(500).json({ message: "Server error. Try again later." });
    }
    
    if (results.length > 0) {
      console.log("Email already exists:", email);
      return res.status(400).json({ message: "Email already registered" });
    }

    // Insert new user
    db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword],
      (err, result) => {
        if (err) {
          console.error("INSERT error during registration:", err);
          return res.status(500).json({ message: "Database error" });
        }
        console.log("User registered successfully:", result.insertId);
        res.status(201).json({ message: "Registered successfully!" });
      }
    );
  });
};

// User login
export const loginUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (err) {
      console.error("Login DB error:", err);
      return res.status(500).json({ message: "Server error. Try again later." });
    }
    if (!results || results.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const validPassword = bcrypt.compareSync(password, results[0].password);
    if (!validPassword) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.status(200).json({
      message: "Login successful",
      user: { id: results[0].id, name: results[0].name, email: results[0].email },
    });
  });
};
