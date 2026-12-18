
import Cancellation from "../models/Cancellation.js";
import Booking from "../models/Booking.js";
import SeatInventory from "../models/SeatInventory.js";

// USER: REQUEST TICKET CANCELLATION
export const requestCancellation = async (req, res) => {
  try {
    const { reason } = req.body;

    if (!reason?.trim()) {
      return res.status(400).json({
        message: "Please provide a cancellation reason"
      });
    }

    const booking = await Booking.findOne({
      _id: req.params.bookingId,
      user: req.user._id
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    if (booking.bookingStatus !== "Confirmed") {
      return res.status(400).json({
        message: "Only confirmed bookings can be cancelled"
      });
    }

    const existingRequest = await Cancellation.findOne({
      booking: booking._id,
      cancellationStatus: "Requested"
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "Cancellation request already exists"
      });
    }

    const cancellation = await Cancellation.create({
      booking: booking._id,
      user: req.user._id,
      pnr: booking.pnr,
      reason: reason.trim(),
      cancellationStatus: "Requested",
      refundAmount: booking.totalFare,
      refundStatus: "Pending"
    });

    res.status(201).json({
      message: "Cancellation request submitted successfully",
      cancellation
    });

  } catch (error) {
    res.status(500).json({
      message: "Cancellation request failed",
      error: error.message
    });
  }
};

// USER: VIEW OWN CANCELLATION REQUESTS
export const getMyCancellations = async (req, res) => {
  try {
    const cancellations = await Cancellation.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: cancellations.length,
      cancellations
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch cancellation requests",
      error: error.message
    });
  }
};

// ADMIN: VIEW ALL CANCELLATION REQUESTS
export const getAllCancellations = async (req, res) => {
  try {
    const cancellations = await Cancellation.find()
      .populate("user", "name email")
      .populate("booking", "pnr trainName trainNumber journeyDate totalFare")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: cancellations.length,
      cancellations
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch cancellation requests",
      error: error.message
    });
  }
};

// ADMIN: APPROVE OR REJECT CANCELLATION
export const updateCancellationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Approved or Rejected"
      });
    }

    const cancellation = await Cancellation.findById(req.params.id);

    if (!cancellation) {
      return res.status(404).json({
        message: "Cancellation request not found"
      });
    }

    if (cancellation.cancellationStatus !== "Requested") {
      return res.status(400).json({
        message: "This request has already been processed"
      });
    }

    const booking = await Booking.findById(cancellation.booking);

    if (!booking || booking.bookingStatus !== "Confirmed") {
      return res.status(400).json({
        message: "Booking cannot be cancelled"
      });
    }

    if (status === "Approved") {
      const inventory = await SeatInventory.findOne({
        train: booking.train,
        journeyDate: booking.journeyDate,
        coachClass: booking.coachClass
      });

      if (!inventory) {
        return res.status(404).json({
          message: "Seat inventory not found"
        });
      }

      // RELEASE RESERVED SEATS
      await SeatInventory.findByIdAndUpdate(
        inventory._id,
        {
          $inc: {
            availableSeats: booking.passengers.length
          }
        }
      );

      booking.bookingStatus = "Cancelled";
      booking.paymentStatus = "Refunded";
      await booking.save();

      cancellation.refundStatus = "Processed";
    } else {
      cancellation.refundStatus = "Not Applicable";
    }

    cancellation.cancellationStatus = status;
    await cancellation.save();

    res.status(200).json({
      message: `Cancellation request ${status.toLowerCase()} successfully`,
      cancellation,
      booking
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update cancellation",
      error: error.message
    });
  }
};
