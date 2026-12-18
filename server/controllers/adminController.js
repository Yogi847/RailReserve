
import User from "../models/user.js";
import Train from "../models/Train.js";
import Booking from "../models/Booking.js";
import Payment from "../models/Payment.js";

// ADMIN DASHBOARD STATISTICS
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalTrains = await Train.countDocuments({ isActive: true });
    const totalBookings = await Booking.countDocuments();
    const confirmedBookings = await Booking.countDocuments({
      bookingStatus: "Confirmed"
    });

    const cancelledBookings = await Booking.countDocuments({
      bookingStatus: "Cancelled"
    });

    const revenueResult = await Payment.aggregate([
      { $match: { paymentStatus: "Success" } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$amount" }
        }
      }
    ]);

    const totalRevenue = revenueResult[0]?.totalRevenue || 0;

    res.status(200).json({
      totalUsers,
      totalTrains,
      totalBookings,
      confirmedBookings,
      cancelledBookings,
      totalRevenue
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch dashboard statistics",
      error: error.message
    });
  }
};

// GET ALL USERS
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: users.length,
      users
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch users",
      error: error.message
    });
  }
};

// GET ALL BOOKINGS
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email phone")
      .populate("train", "trainNumber trainName")
      .sort({ createdAt: -1 });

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

// GET ALL PAYMENTS
export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("user", "name email")
      .populate("booking", "pnr trainName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: payments.length,
      payments
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch payments",
      error: error.message
    });
  }
};
