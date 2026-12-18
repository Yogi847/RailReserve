
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";

function BookingConfirmation() {
  const { bookingId } = useParams();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await API.get(`/bookings/${bookingId}`);
        setBooking(response.data.booking || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load booking details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [bookingId]);

  const copyPNR = async () => {
    try {
      await navigator.clipboard.writeText(String(booking.pnr));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Unable to copy PNR. Please copy it manually.");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <p className="text-lg font-semibold text-blue-950">
          Loading booking details...
        </p>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
        <p className="mb-5 text-center font-semibold text-red-600">
          {error || "Booking not found."}
        </p>
        <Link
          to="/"
          className="rounded-lg bg-blue-950 px-6 py-3 font-bold text-white hover:bg-blue-900"
        >
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto w-full max-w-4xl">

        {/* Confirmation Header */}
        <div className="mb-6 rounded-2xl bg-white p-6 text-center shadow-sm sm:p-9">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-4xl font-bold text-green-600">
            ✓
          </div>

          <h1 className="text-2xl font-extrabold text-green-700 sm:text-3xl">
            Booking Confirmed!
          </h1>

          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Your simulated payment was successful.
            Your ticket has been booked successfully.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-500"></span>
            {booking.bookingStatus || "Confirmed"}
          </div>
        </div>

        
{/* PNR Card */}
<div className="mb-6 rounded-2xl bg-gradient-to-r from-blue-950 to-blue-800 p-6 text-white shadow-lg sm:p-8">
  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <p className="text-sm font-medium text-blue-200">
        Your Booking Reference
      </p>

      <p className="mt-2 text-3xl font-extrabold tracking-widest sm:text-4xl">
        {booking.pnr || "N/A"}
      </p>

      <p className="mt-2 text-sm text-blue-200">
        Keep this PNR number for future reference.
      </p>
    </div>

    <button
      type="button"
      onClick={copyPNR}
      className="w-full rounded-lg bg-yellow-400 px-5 py-3 font-bold text-blue-950 transition hover:bg-yellow-300 sm:w-auto"
    >
      {copied ? "Copied!" : "Copy PNR"}
    </button>
  </div>
</div>


        {/* Journey Information */}
        <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold text-blue-950">
              Journey Information
            </h2>

            <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-800">
              {booking.coachClass}
            </span>
          </div>

          <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Train Name</p>
              <p className="mt-1 font-bold text-slate-900">
                {booking.trainName || "N/A"}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Train Number</p>
              <p className="mt-1 font-bold text-slate-900">
                {booking.trainNumber || "N/A"}
              </p>
            </div>
          </div>

          {/* Route */}
          <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-5">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  From
                </p>
                <p className="mt-2 break-words text-lg font-extrabold text-blue-950 sm:text-xl">
                  {booking.source || "N/A"}
                </p>
              </div>

              <div className="flex flex-col items-center text-blue-700">
                <span className="text-2xl">→</span>
                <span className="text-xs font-semibold">Journey</span>
              </div>

              <div className="min-w-0 text-right">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  To
                </p>
                <p className="mt-2 break-words text-lg font-extrabold text-blue-950 sm:text-xl">
                  {booking.destination || "N/A"}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Journey Date</p>
              <p className="mt-1 font-bold text-slate-900">
                {new Date(booking.journeyDate).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Coach Class</p>
              <p className="mt-1 font-bold text-slate-900">
                {booking.coachClass || "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Passenger Information */}
        <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm sm:p-8">
          <h2 className="mb-5 text-xl font-extrabold text-blue-950">
            Passenger Information
          </h2>

          <div className="space-y-4">
            {booking.passengers?.map((passenger, index) => (
              <div
                key={index}
                className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Passenger {index + 1}
                  </p>

                  <p className="mt-1 text-lg font-bold text-blue-950">
                    {passenger.name}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Age: {passenger.age} | Gender: {passenger.gender}
                  </p>
                </div>

                <div className="rounded-lg bg-blue-50 px-5 py-3 sm:min-w-32 sm:text-center">
                  <p className="text-xs font-semibold text-blue-600">
                    Seat Number
                  </p>
                  <p className="mt-1 font-extrabold text-blue-950">
                    {passenger.seatNumber || "Seat pending"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fare Summary */}
        <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm sm:p-8">
          <h2 className="mb-5 text-xl font-extrabold text-blue-950">
            Booking Summary
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-slate-500">Booking Status</span>
              <span className="font-bold text-green-600">
                {booking.bookingStatus || "Confirmed"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-slate-500">Payment Status</span>
              <span className="font-bold text-green-600">
                {booking.paymentStatus || "Paid"}
              </span>
            </div>

            <div className="border-t border-dashed border-slate-300 pt-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold text-slate-700">
                  Total Fare
                </span>
                <span className="text-2xl font-extrabold text-blue-950">
                  ₹{booking.totalFare ?? "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            to="/bookings"
            className="flex-1 rounded-xl bg-blue-950 px-6 py-4 text-center font-bold text-white transition hover:bg-blue-900"
          >
            View My Bookings
          </Link>

          <Link
            to="/trains"
            className="flex-1 rounded-xl border-2 border-blue-950 bg-white px-6 py-4 text-center font-bold text-blue-950 transition hover:bg-blue-50"
          >
            Book Another Ticket
          </Link>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          RailReserve | Digital Train Reservation System
        </p>
      </div>
    </div>
  );
}

export default BookingConfirmation;
