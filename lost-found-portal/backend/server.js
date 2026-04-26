import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import authRoutes from "./routes/authRoutes.js";
import itemRoutes from "./routes/itemRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Static folder for uploaded images
app.use("/uploads", express.static(path.join(process.cwd(), "backend/uploads")));

// Routes
app.use("/api/auth", authRoutes);       // User registration/login routes
app.use("/api/items", itemRoutes);      // Item add/fetch/delete routes
app.use("/api/admin", adminRoutes);     // Admin login/dashboard routes

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
