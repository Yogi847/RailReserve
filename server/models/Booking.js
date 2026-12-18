
import mongoose from "mongoose";

const passengerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    age: {
      type: Number,
      required: true,
      min: 1
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true
    },
    seatNumber: {
      type: String,
      default: null
    },
    berthType: {
      type: String,
      default: null
    }
  },
  { _id: false }
);

const bookingSchema = new mongoose.Schema(
  {
    pnr: {
      type: String,
      required: true,
      unique: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    train: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Train",
      required: true
    },
    trainNumber: {
      type: String,
      required: true
    },
    trainName: {
      type: String,
      required: true
    },
    source: {
      type: String,
      required: true
    },
    destination: {
      type: String,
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
    passengers: {
      type: [passengerSchema],
      required: true,
      validate: {
        validator: function (passengers) {
          return passengers.length > 0;
        },
        message: "At least one passenger is required"
      }
    },
    totalFare: {
      type: Number,
      required: true,
      min: 0
    },
    bookingStatus: {
      type: String,
      enum: ["Confirmed", "Cancelled", "Pending"],
      default: "Pending"
    },
    paymentStatus: {
      type: String,
      enum: ["Paid", "Failed", "Pending", "Refunded"],
      default: "Pending"
    }
  },
  { timestamps: true }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
