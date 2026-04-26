import express from "express";
import { addItem, getItems, deleteItem, upload } from "../controllers/itemController.js";

const router = express.Router();

router.post("/", upload.single("image"), addItem);
router.get("/", getItems);
router.delete("/:id", deleteItem);  // Ensure deleteItem is imported here

export default router;
