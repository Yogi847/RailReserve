
import express from "express";

import {
  makePayment,
  getPaymentDetails
} from "../controllers/paymentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, makePayment);

router.get("/:bookingId", protect, getPaymentDetails);

export default router;
