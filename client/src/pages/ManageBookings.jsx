
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await API.get("/admin/bookings");
        setBookings(response.data.bookings || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load bookings."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const confirmed = bookings.filter(
    (b) => b.bookingStatus === "Confirmed"
  ).length;

  const cancelled = bookings.filter(
    (b) => b.bookingStatus === "Cancelled"
  ).length;

  const pending = bookings.filter(
    (b) => b.bookingStatus === "Pending"
  ).length;

  const getStatusStyle = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      case "Pending":
        return "bg-amber-100 text-amber-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 px-5 py-10 text-white sm:px-8 sm:py-14">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-yellow-400">
            RailReserve Administration
          </p>

          <h1 className="text-3xl font-extrabold sm:text-4xl">
            Manage Bookings
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-200 sm:text-base">
            View customer reservations, track PNR details and
            monitor booking statuses across the platform.
          </p>

          <Link
            to="/admin"
            className="mt-6 inline-block text-sm font-semibold text-yellow-400 hover:text-yellow-300"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        {loading ? (
          <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
            <p className="font-medium text-slate-600">
              Loading bookings...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center text-red-700">
            {error}
          </div>
        ) : (
          <>
            {/* Statistics */}
            <section className="mb-9">
              <h2 className="mb-5 text-xl font-bold text-slate-900">
                Booking Overview
              </h2>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-slate-500">
                    Total Bookings
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold text-blue-950">
                    {bookings.length}
                  </h3>
                </div>

                <div className="rounded-2xl border border-green-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-slate-500">
                    Confirmed
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold text-green-700">
                    {confirmed}
                  </h3>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-slate-500">
                    Pending
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold text-amber-600">
                    {pending}
                  </h3>
                </div>

                <div className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-slate-500">
                    Cancelled
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold text-red-600">
                    {cancelled}
                  </h3>
                </div>
              </div>
            </section>

            {/* Booking Table */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-5 sm:px-7">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    All Reservations
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Complete list of customer bookings.
                  </p>
                </div>

                <span className="rounded-full bg-blue-100 px-4 py-2 text-xs font-bold text-blue-800">
                  {bookings.length} RECORDS
                </span>
              </div>

              {bookings.length === 0 ? (
                <div className="px-5 py-16 text-center">
                  <div className="text-5xl">🎫</div>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    No Bookings Found
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Customer bookings will appear here.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[850px] text-left">
                    <thead className="bg-blue-950 text-xs uppercase tracking-wider text-white">
                      <tr>
                        <th className="px-5 py-4">PNR</th>
                        <th className="px-5 py-4">Train Details</th>
                        <th className="px-5 py-4">Customer</th>
                        <th className="px-5 py-4">Journey Date</th>
                        <th className="px-5 py-4">Passengers</th>
                        <th className="px-5 py-4">Fare</th>
                        <th className="px-5 py-4">Status</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {bookings.map((booking) => (
                        <tr
                          key={booking._id}
                          className="transition hover:bg-blue-50/50"
                        >
                          <td className="whitespace-nowrap px-5 py-5">
                            <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-bold text-blue-950">
                              {booking.pnr}
                            </span>
                          </td>

                          <td className="px-5 py-5">
                            <p className="font-bold text-slate-800">
                              {booking.trainName}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              Train No: {booking.trainNumber}
                            </p>
                          </td>

                          <td className="px-5 py-5 font-medium text-slate-700">
                            {booking.user?.name || "Customer"}
                          </td>

                          <td className="whitespace-nowrap px-5 py-5 text-sm text-slate-600">
                            {formatDate(booking.journeyDate)}
                          </td>

                          <td className="px-5 py-5 text-center text-sm font-semibold text-slate-700">
                            {booking.passengers?.length || 0}
                          </td>

                          <td className="whitespace-nowrap px-5 py-5 font-bold text-slate-800">
                            ₹{booking.totalFare ?? 0}
                          </td>

                          <td className="px-5 py-5">
                            <span className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(booking.bookingStatus)}`}>
                              {booking.bookingStatus || "Unknown"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="border-t border-slate-200 bg-slate-50 px-5 py-4 text-xs text-slate-500 sm:px-7">
                Booking records are retrieved from the RailReserve database.
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default ManageBookings;
