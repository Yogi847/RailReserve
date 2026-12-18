
import mongoose from "mongoose";

const seatInventorySchema = new mongoose.Schema(
  {
    train: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Train",
      required: true
    },
    journeyDate: {
      type: Date,
      required: true
    },
    coachClass: {
      type: String,
      required: true
    },
    totalSeats: {
      type: Number,
      required: true,
      min: 0
    },
    availableSeats: {
      type: Number,
      required: true,
      min: 0
    },
    nextSeatNumber: {
      type: Number,
      default: 1,
      min: 1
    }
  },
  { timestamps: true }
);

// One inventory record per train, date and coach class
seatInventorySchema.index(
  {
    train: 1,
    journeyDate: 1,
    coachClass: 1
  },
  { unique: true }
);

const SeatInventory = mongoose.model(
  "SeatInventory",
  seatInventorySchema
);

export default SeatInventory;
