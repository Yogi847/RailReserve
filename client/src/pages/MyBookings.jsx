
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copiedPNR, setCopiedPNR] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await API.get("/bookings/my-bookings");
        setBookings(response.data.bookings || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your bookings."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const copyPNR = async (pnr) => {
    try {
      await navigator.clipboard.writeText(String(pnr));
      setCopiedPNR(pnr);
      setTimeout(() => setCopiedPNR(""), 2000);
    } catch {
      alert("Unable to copy PNR. Please copy it manually.");
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
        <p className="text-lg font-semibold text-blue-950">
          Loading your bookings...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-950 to-blue-800 px-5 py-12 text-center text-white sm:py-14">
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          My Bookings
        </h1>

        <p className="mt-3 text-sm text-blue-200 sm:text-base">
          View and manage all your train reservations in one place.
        </p>

        <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2">
          <span className="text-yellow-400">●</span>
          <span className="text-sm font-semibold">
            {bookings.length} {bookings.length === 1 ? "Booking" : "Bookings"}
          </span>
        </div>
      </div>

      {/* Booking List */}
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center text-red-700">
            {error}
          </div>
        )}

        {!error && bookings.length === 0 && (
          <div className="rounded-2xl bg-white px-5 py-12 text-center shadow-sm sm:p-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-4xl">
              🚆
            </div>

            <h2 className="mt-5 text-2xl font-extrabold text-blue-950">
              No Bookings Yet
            </h2>

            <p className="mt-3 text-slate-500">
              You haven't booked any train tickets yet.
              Start planning your next journey!
            </p>

            <Link
              to="/trains"
              className="mt-7 inline-block rounded-lg bg-yellow-400 px-7 py-3 font-bold text-blue-950 transition hover:bg-yellow-300"
            >
              Search Trains
            </Link>
          </div>
        )}

        <div className="space-y-6">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
            >

              {/* Booking Card Header */}
              <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold text-blue-950 sm:text-xl">
                    {booking.trainName}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Train No: {booking.trainNumber}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span className="text-sm text-slate-500">
                      PNR:
                    </span>

                    <span className="font-bold tracking-wide text-blue-950">
                      {booking.pnr}
                    </span>

                    <button
                      type="button"
                      onClick={() => copyPNR(booking.pnr)}
                      className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800 transition hover:bg-blue-100"
                    >
                      {copiedPNR === booking.pnr ? "Copied!" : "Copy PNR"}
                    </button>
                  </div>
                </div>

                <div className="flex items-center">
                  <span
                    className={`rounded-full px-4 py-2 text-sm font-bold ${getStatusStyle(
                      booking.bookingStatus
                    )}`}
                  >
                    {booking.bookingStatus || "Pending"}
                  </span>
                </div>
              </div>

              {/* Journey Route */}
              <div className="bg-blue-50/60 px-5 py-5 sm:px-6">
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      From
                    </p>
                    <p className="mt-1 break-words text-base font-extrabold text-blue-950 sm:text-lg">
                      {booking.source}
                    </p>
                  </div>

                  <div className="text-center text-2xl text-blue-700">
                    →
                  </div>

                  <div className="min-w-0 text-right">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      To
                    </p>
                    <p className="mt-1 break-words text-base font-extrabold text-blue-950 sm:text-lg">
                      {booking.destination}
                    </p>
                  </div>
                </div>
              </div>

              {/* Booking Details */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-6 p-5 sm:grid-cols-3 sm:p-6">
                <div>
                  <p className="text-xs text-slate-500 sm:text-sm">
                    Journey Date
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                    {new Date(booking.journeyDate).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 sm:text-sm">
                    Coach Class
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                    {booking.coachClass}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 sm:text-sm">
                    Passengers
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                    {booking.passengers?.length || 0}
                  </p>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <p className="text-xs text-slate-500 sm:text-sm">
                    Total Fare
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-blue-950">
                    ₹{booking.totalFare}
                  </p>
                </div>
              </div>

              {/* Card Actions */}
              <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <Link
                  to={`/booking-confirmation/${booking._id}`}
                  className="text-center text-sm font-bold text-blue-800 transition hover:text-blue-600"
                >
                  View Booking Details →
                </Link>

                {booking.bookingStatus === "Confirmed" && (
                  <Link
                    to={`/cancellation/${booking._id}`}
                    className="rounded-lg bg-red-600 px-5 py-2.5 text-center text-sm font-bold text-white transition hover:bg-red-700"
                  >
                    Cancel Ticket
                  </Link>
                )}
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Action */}
        {bookings.length > 0 && (
          <div className="mt-8 text-center">
            <Link
              to="/trains"
              className="inline-block rounded-lg bg-yellow-400 px-7 py-3 font-bold text-blue-950 transition hover:bg-yellow-300"
            >
              + Book Another Ticket
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}

export default MyBookings;
