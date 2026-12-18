
import express from "express";

import {
  requestCancellation,
  getMyCancellations,
  getAllCancellations,
  updateCancellationStatus
} from "../controllers/cancellationController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// USER ROUTES
router.post("/:bookingId", protect, requestCancellation);
router.get("/my-cancellations", protect, getMyCancellations);

// ADMIN ROUTES
router.get("/", protect, adminOnly, getAllCancellations);
router.put("/:id/status", protect, adminOnly, updateCancellationStatus);

export default router;
