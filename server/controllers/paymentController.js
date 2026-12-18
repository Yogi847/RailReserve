
import Payment from "../models/Payment.js";
import Booking from "../models/Booking.js";
import Train from "../models/Train.js";
import SeatInventory from "../models/SeatInventory.js";
import crypto from "crypto";

// MAKE PAYMENT AND RESERVE SEATS
export const makePayment = async (req, res) => {
  let reservedInventoryId = null;
  let paymentId = null;
  let passengerCount = 0;
  let reservationFinalized = false;

  try {
    const { bookingId, paymentMethod, simulateStatus } = req.body;

    if (!bookingId || !paymentMethod) {
      return res.status(400).json({
        message: "Booking ID and payment method are required"
      });
    }

    const allowedMethods = [
      "UPI",
      "Card",
      "Net Banking",
      "Wallet"
    ];

    if (!allowedMethods.includes(paymentMethod)) {
      return res.status(400).json({
        message: "Invalid payment method"
      });
    }

    const booking = await Booking.findOne({
      _id: bookingId,
      user: req.user._id
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    if (
      booking.bookingStatus !== "Pending" ||
      !["Pending", "Failed"].includes(booking.paymentStatus)
    ) {
      return res.status(400).json({
        message: "This booking cannot be paid"
      });
    }

    const paymentResult = simulateStatus || "Success";

    if (!["Success", "Failed"].includes(paymentResult)) {
      return res.status(400).json({
        message: "Invalid simulated payment status"
      });
    }

    // FAILED PAYMENT: DO NOT RESERVE SEATS
    if (paymentResult === "Failed") {
      const failedPayment = await Payment.create({
        booking: booking._id,
        user: req.user._id,
        transactionId: `TXN-${crypto.randomUUID()}`,
        amount: booking.totalFare,
        paymentMethod,
        paymentStatus: "Failed"
      });

      paymentId = failedPayment._id;

      booking.paymentStatus = "Failed";
      await booking.save();

      return res.status(200).json({
        message: "Payment failed. You can retry payment.",
        payment: failedPayment
      });
    }

    // SUCCESSFUL PAYMENT: CHECK TRAIN AND CLASS
    const train = await Train.findById(booking.train);

    if (!train || !train.isActive) {
      return res.status(404).json({
        message: "Train is no longer available"
      });
    }

    const selectedClass = train.classes.find(
      item => item.classType === booking.coachClass
    );

    if (!selectedClass) {
      return res.status(400).json({
        message: "Selected coach class is unavailable"
      });
    }

    passengerCount = booking.passengers.length;

    // FIND OR CREATE JOURNEY-SPECIFIC SEAT INVENTORY
    const inventoryQuery = {
      train: booking.train,
      journeyDate: booking.journeyDate,
      coachClass: booking.coachClass
    };

    let inventory = await SeatInventory.findOne(inventoryQuery);

    if (!inventory) {
      try {
        inventory = await SeatInventory.create({
          ...inventoryQuery,
          totalSeats: selectedClass.totalSeats,
          availableSeats: selectedClass.totalSeats,
          nextSeatNumber: 1
        });
      } catch (error) {
        // Another request may have created the same inventory.
        if (error.code === 11000) {
          inventory = await SeatInventory.findOne(inventoryQuery);
        } else {
          throw error;
        }
      }
    }

    if (!inventory) {
      throw new Error("Could not create or find seat inventory");
    }

    // ATOMIC SEAT RESERVATION
    const reservedInventory = await SeatInventory.findOneAndUpdate(
      {
        _id: inventory._id,
        availableSeats: { $gte: passengerCount }
      },
      {
        $inc: {
          availableSeats: -passengerCount,
          nextSeatNumber: passengerCount
        }
      },
      { new: true }
    );

    if (!reservedInventory) {
      return res.status(409).json({
        message: "Not enough seats available for this journey"
      });
    }

    reservedInventoryId = reservedInventory._id;

    // ASSIGN DEMO SEAT NUMBERS
    const firstSeatNumber =
      reservedInventory.nextSeatNumber - passengerCount + 1;

    booking.passengers.forEach((passenger, index) => {
      passenger.seatNumber = `S-${firstSeatNumber + index}`;
    });

    // CREATE SUCCESSFUL PAYMENT RECORD
    const successfulPayment = await Payment.create({
      booking: booking._id,
      user: req.user._id,
      transactionId: `TXN-${crypto.randomUUID()}`,
      amount: booking.totalFare,
      paymentMethod,
      paymentStatus: "Success"
    });

    paymentId = successfulPayment._id;

    // CONFIRM BOOKING
    booking.paymentStatus = "Paid";
    booking.bookingStatus = "Confirmed";

    await booking.save();

    reservationFinalized = true;

    return res.status(200).json({
      message: "Payment successful! Your seats are reserved.",
      payment: successfulPayment,
      booking
    });

  } catch (error) {
    console.error("Payment Error:", error.message);

    // COMPENSATE IF THE BOOKING WAS NOT COMPLETED
    if (!reservationFinalized) {
      if (reservedInventoryId && passengerCount > 0) {
        await SeatInventory.findByIdAndUpdate(
          reservedInventoryId,
          {
            $inc: {
              availableSeats: passengerCount
            }
          }
        );
      }

      if (paymentId) {
        await Payment.findByIdAndDelete(paymentId);
      }
    }

    return res.status(500).json({
      message: "Payment processing failed",
      error: error.message
    });
  }
};

// GET PAYMENT DETAILS
export const getPaymentDetails = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.bookingId,
      user: req.user._id
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    const payments = await Payment.find({
      booking: booking._id,
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: payments.length,
      payments
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch payment details",
      error: error.message
    });
  }
};
