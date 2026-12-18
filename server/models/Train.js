
import mongoose from "mongoose";

const trainSchema = new mongoose.Schema(
  {
    trainNumber: {
      type: String,
      required: true,
      unique: true
    },
    trainName: {
      type: String,
      required: true,
      trim: true
    },
    source: {
      type: String,
      required: true
    },
    destination: {
      type: String,
      required: true
    },
    departureTime: {
      type: String,
      required: true
    },
    arrivalTime: {
      type: String,
      required: true
    },
    journeyDuration: {
      type: String,
      required: true
    },
    runningDays: [{
      type: String
    }],
    classes: [{
      classType: {
        type: String,
        enum: ["SL", "3A", "2A", "1A", "CC", "EC"],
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
      fare: {
        type: Number,
        required: true,
        min: 0
      }
    }],
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Train = mongoose.model("Train", trainSchema);

export default Train;
