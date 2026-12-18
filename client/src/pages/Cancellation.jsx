
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Cancellation() {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [reason, setReason] = useState("");
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await API.get(`/bookings/${bookingId}`);
        setBooking(response.data.booking || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load booking."
        );
      } finally {
        setFetching(false);
      }
    };

    fetchBooking();
  }, [bookingId]);

  const handleCancellation = async (e) => {
    e.preventDefault();

    if (!reason.trim()) {
      setError("Please enter a cancellation reason.");
      return;
    }

    if (booking?.bookingStatus !== "Confirmed") {
      setError("Only confirmed bookings can be cancelled.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const response = await API.post(
        `/cancellations/${bookingId}`,
        { reason: reason.trim() }
      );

      setMessage(
        response.data.message || "Cancellation request submitted successfully."
      );

      setTimeout(() => navigate("/bookings"), 2000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to submit cancellation request."
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <p className="font-semibold text-blue-950">
          Loading booking information...
        </p>
      </div>
    );
  }

  const isConfirmed = booking?.bookingStatus === "Confirmed";

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-950 to-blue-800 px-5 py-12 text-center text-white sm:py-14">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-500/20 text-3xl">
          !
        </div>

        <h1 className="text-3xl font-extrabold sm:text-4xl">
          Cancel Ticket
        </h1>

        <p className="mt-3 text-sm text-blue-200 sm:text-base">
          Manage your reservation cancellation request.
        </p>
      </div>

      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">

        {/* Booking Information */}
        {booking && (
          <div className="mb-6 overflow-hidden rounded-2xl bg-white shadow-sm">

            <div className="bg-blue-50 px-5 py-4 sm:px-7">
              <h2 className="text-lg font-extrabold text-blue-950">
                Booking Information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review your ticket details before requesting cancellation.
              </p>
            </div>

            <div className="p-5 sm:p-7">

              <div className="flex flex-col gap-2 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Train
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold text-blue-950">
                    {booking.trainName}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Train No: {booking.trainNumber}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full px-4 py-2 text-sm font-bold ${
                    isConfirmed
                      ? "bg-green-100 text-green-700"
                      : booking.bookingStatus === "Cancelled"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {booking.bookingStatus || "Pending"}
                </span>
              </div>

              <div className="my-5 rounded-xl bg-blue-50 p-4">
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500">
                      FROM
                    </p>
                    <p className="mt-1 break-words font-extrabold text-blue-950">
                      {booking.source}
                    </p>
                  </div>

                  <span className="text-2xl text-blue-700">→</span>

                  <div className="min-w-0 text-right">
                    <p className="text-xs font-semibold text-slate-500">
                      TO
                    </p>
                    <p className="mt-1 break-words font-extrabold text-blue-950">
                      {booking.destination}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-slate-500">PNR Number</p>
                  <p className="mt-1 break-all font-bold text-blue-950">
                    {booking.pnr}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Journey Date</p>
                  <p className="mt-1 font-bold text-slate-900">
                    {new Date(booking.journeyDate).toLocaleDateString("en-IN")}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Coach Class</p>
                  <p className="mt-1 font-bold text-slate-900">
                    {booking.coachClass}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Passengers</p>
                  <p className="mt-1 font-bold text-slate-900">
                    {booking.passengers?.length || 0}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Total Fare</p>
                  <p className="mt-1 font-extrabold text-blue-950">
                    ₹{booking.totalFare}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Cancellation Form */}
        <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-8">

          <h2 className="text-xl font-extrabold text-blue-950">
            Cancellation Request
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Please tell us why you want to cancel this ticket.
          </p>

          {!booking && (
            <div className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              {error || "Booking information is unavailable."}
            </div>
          )}

          {booking && !isConfirmed && (
            <div className="mt-5 rounded-xl border border-yellow-200 bg-yellow-50 p-4">
              <p className="font-bold text-yellow-800">
                Cancellation unavailable
              </p>
              <p className="mt-1 text-sm text-yellow-700">
                Only confirmed bookings can be submitted for cancellation.
                Current status: {booking.bookingStatus}.
              </p>
            </div>
          )}

          {isConfirmed && (
            <form onSubmit={handleCancellation} className="mt-6">

              <label className="mb-3 block text-sm font-bold text-slate-700">
                Reason for Cancellation
              </label>

              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Please explain why you want to cancel your ticket..."
                required
                rows={5}
                className="w-full resize-y rounded-xl border border-slate-300 p-4 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
              />

              <p className="mt-2 text-xs text-slate-400">
                Please provide a clear reason for your cancellation request.
              </p>

              <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4">
                <p className="font-bold text-red-700">
                  Important Notice
                </p>
                <p className="mt-1 text-sm text-red-600">
                  Your cancellation request will be sent to the administrator
                  for review. Your ticket is not cancelled immediately.
                </p>
              </div>

              {error && (
                <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              {message && (
                <p className="mt-5 rounded-lg bg-green-50 p-3 text-sm font-medium text-green-700">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || !!message}
                className="mt-6 w-full rounded-xl bg-red-600 px-6 py-4 font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Submitting Request..."
                  : message
                  ? "Request Submitted"
                  : "Submit Cancellation Request"}
              </button>
            </form>
          )}

          <Link
            to="/bookings"
            className="mt-4 block rounded-xl border border-slate-300 px-6 py-3 text-center font-bold text-blue-950 transition hover:bg-slate-50"
          >
            Back to My Bookings
          </Link>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          RailReserve | Ticket Cancellation Management
        </p>
      </div>
    </div>
  );
}

export default Cancellation;
