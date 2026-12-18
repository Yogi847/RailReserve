
import express from "express";

import {
  getDashboardStats,
  getAllUsers,
  getAllBookings,
  getAllPayments
} from "../controllers/adminController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect, adminOnly);

router.get("/dashboard", getDashboardStats);
router.get("/users", getAllUsers);
router.get("/bookings", getAllBookings);
router.get("/payments", getAllPayments);

export default router;
