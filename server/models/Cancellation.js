
import mongoose from "mongoose";

const cancellationSchema = new mongoose.Schema(
  {
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    pnr: {
      type: String,
      required: true
    },
    reason: {
      type: String,
      trim: true,
      default: "Not specified"
    },
    cancellationStatus: {
      type: String,
      enum: ["Requested", "Approved", "Rejected"],
      default: "Requested"
    },
    refundAmount: {
      type: Number,
      default: 0,
      min: 0
    },
    refundStatus: {
      type: String,
      enum: ["Pending", "Processed", "Not Applicable"],
      default: "Pending"
    },
    cancelledAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

const Cancellation = mongoose.model(
  "Cancellation",
  cancellationSchema
);

export default Cancellation;
