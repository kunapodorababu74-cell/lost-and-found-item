import db from './config/db.js';
import bcrypt from 'bcryptjs';

const email = 'deva22@gmail.com';
const password = 'Deva@22';
const name = 'Admin-Deva';

const hashedPassword = bcrypt.hashSync(password, 10);

db.query(
  "INSERT INTO admin (email, password, name) VALUES (?, ?, ?)",
  [email, hashedPassword, name],
  (err) => {
    if (err) console.error("Failed to add admin:", err);
    else console.log("Admin added successfully.");
    process.exit();
  }
);
