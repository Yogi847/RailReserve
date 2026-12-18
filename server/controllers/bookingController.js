
import Booking from "../models/Booking.js";
import Train from "../models/Train.js";
import SeatInventory from "../models/SeatInventory.js";
import generatePNR from "../utils/generatePNR.js";
import calculateFare from "../utils/calculateFare.js";

// CREATE PENDING BOOKING
export const createBooking = async (req, res) => {
  try {
    const {
      trainId,
      journeyDate,
      coachClass,
      passengers
    } = req.body;

    if (!trainId || !journeyDate || !coachClass ||
        !Array.isArray(passengers) || passengers.length === 0) {
      return res.status(400).json({
        message: "Please provide all booking details"
      });
    }

    const date = new Date(journeyDate);

    if (
      Number.isNaN(date.getTime()) ||
      date < new Date(new Date().setHours(0, 0, 0, 0))
    ) {
      return res.status(400).json({
        message: "Please select a valid journey date"
      });
    }

    const train = await Train.findById(trainId);

    if (!train || !train.isActive) {
      return res.status(404).json({
        message: "Train not found"
      });
    }

    const selectedClass = train.classes.find(
      (item) => item.classType === coachClass
    );

    if (!selectedClass) {
      return res.status(400).json({
        message: "Selected coach class is unavailable"
      });
    }

    for (const passenger of passengers) {
      if (
        !passenger.name?.trim() ||
        !Number.isInteger(Number(passenger.age)) ||
        Number(passenger.age) < 1 ||
        !["Male", "Female", "Other"].includes(passenger.gender)
      ) {
        return res.status(400).json({
          message: "Please provide valid passenger details"
        });
      }
    }

    const totalFare = calculateFare(
      train,
      coachClass,
      passengers.length
    );

    const booking = await Booking.create({
      pnr: generatePNR(),
      user: req.user._id,
      train: train._id,
      trainNumber: train.trainNumber,
      trainName: train.trainName,
      source: train.source,
      destination: train.destination,
      journeyDate: date,
      coachClass,
      passengers,
      totalFare,
      bookingStatus: "Pending",
      paymentStatus: "Pending"
    });

    res.status(201).json({
      message: "Booking created. Complete payment to reserve seats.",
      booking
    });

  } catch (error) {
    console.error("Booking Error:", error.message);

    res.status(500).json({
      message: "Booking failed",
      error: error.message
    });
  }
};

// GET USER BOOKINGS
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user._id
    }).populate("train", "trainNumber trainName source destination");

    res.status(200).json({
      count: bookings.length,
      bookings
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bookings",
      error: error.message
    });
  }
};

// GET BOOKING DETAILS
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate("train");

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    res.status(200).json(booking);

  } catch (error) {
    res.status(400).json({
      message: "Invalid booking ID",
      error: error.message
    });
  }
};

// CANCEL BOOKING
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    if (booking.bookingStatus === "Cancelled") {
      return res.status(400).json({
        message: "Booking is already cancelled"
      });
    }

    if (booking.bookingStatus === "Confirmed") {
      return res.status(400).json({
        message: "Confirmed ticket cancellation will be handled through the refund module."
      });
    }

    booking.bookingStatus = "Cancelled";
    await booking.save();

    res.status(200).json({
      message: "Pending booking cancelled successfully",
      booking
    });

  } catch (error) {
    res.status(500).json({
      message: "Cancellation failed",
      error: error.message
    });
  }
};
