import express from "express";
import {
  adminLogin,
  getPendingItems,    // Changed from getDashboardItems
  assignItem,
} from "../controllers/adminController.js";

const router = express.Router();

router.post("/login", adminLogin);
router.get("/pending-items", getPendingItems);   // Changed from getDashboardItems
router.post("/assign-item", assignItem);

export default router;
