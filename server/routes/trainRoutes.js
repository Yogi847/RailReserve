
import express from "express";

import {
  getAllTrains,
  searchTrains,
  getTrainById,
  addTrain,
  updateTrain,
  deleteTrain
} from "../controllers/trainController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getAllTrains);
router.get("/search", searchTrains);
router.get("/:id", getTrainById);

// Admin-only routes
router.post("/", protect, adminOnly, addTrain);
router.put("/:id", protect, adminOnly, updateTrain);
router.delete("/:id", protect, adminOnly, deleteTrain);

export default router;
