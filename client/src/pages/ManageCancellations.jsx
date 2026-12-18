
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function ManageCancellations() {
  const [cancellations, setCancellations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchCancellations = async () => {
    try {
      const response = await API.get("/cancellations");
      setCancellations(response.data.cancellations || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load cancellation requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCancellations();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id);
      setError("");
      setMessage("");

      await API.put(`/cancellations/${id}/status`, { status });

      setMessage(
        `Cancellation request ${status.toLowerCase()} successfully.`
      );

      await fetchCancellations();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update cancellation request."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const requested = cancellations.filter(
    (item) => item.cancellationStatus === "Requested"
  ).length;

  const approved = cancellations.filter(
    (item) => item.cancellationStatus === "Approved"
  ).length;

  const rejected = cancellations.filter(
    (item) => item.cancellationStatus === "Rejected"
  ).length;

  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      case "Requested":
        return "bg-amber-100 text-amber-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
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
            Manage Cancellations
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-200 sm:text-base">
            Review customer cancellation requests, approve or reject
            applications and monitor refund information.
          </p>

          <Link
            to="/admin"
            className="mt-6 inline-block text-sm font-semibold text-yellow-400 transition hover:text-yellow-300"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        {/* Alerts */}
        {message && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-semibold text-green-700">
            ✓ {message}
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
            <p className="font-medium text-slate-600">
              Loading cancellation requests...
            </p>
          </div>
        ) : (
          <>
            {/* Statistics */}
            <section className="mb-9">
              <h2 className="mb-5 text-xl font-bold text-slate-900">
                Cancellation Overview
              </h2>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-slate-500">
                    Total Requests
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold text-blue-950">
                    {cancellations.length}
                  </h3>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-slate-500">
                    Awaiting Review
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold text-amber-600">
                    {requested}
                  </h3>
                </div>

                <div className="rounded-2xl border border-green-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-slate-500">
                    Approved
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold text-green-700">
                    {approved}
                  </h3>
                </div>

                <div className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-slate-500">
                    Rejected
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold text-red-600">
                    {rejected}
                  </h3>
                </div>
              </div>
            </section>

            {/* Requests */}
            <section>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Customer Requests
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Review each request before taking action.
                  </p>
                </div>

                <span className="rounded-full bg-blue-100 px-4 py-2 text-xs font-bold text-blue-800">
                  {cancellations.length} RECORDS
                </span>
              </div>

              {cancellations.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center shadow-sm">
                  <div className="text-5xl">📋</div>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    No Cancellation Requests
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Customer cancellation requests will appear here.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5">
                  {cancellations.map((item) => (
                    <article
                      key={item._id}
                      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Booking PNR
                          </p>
                          <h3 className="mt-1 text-xl font-extrabold text-blue-950">
                            {item.pnr || "Not available"}
                          </h3>
                        </div>

                        <span className={`rounded-full px-4 py-2 text-xs font-bold ${getStatusStyle(item.cancellationStatus)}`}>
                          {item.cancellationStatus || "Unknown"}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 sm:p-7">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Customer Information
                          </p>

                          <p className="mt-3 font-bold text-slate-800">
                            {item.user?.name || "Customer"}
                          </p>

                          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Cancellation Reason
                          </p>

                          <p className="mt-2 break-words text-sm leading-6 text-slate-600">
                            {item.reason || "No reason provided."}
                          </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Refund Information
                          </p>

                          <p className="mt-3 text-2xl font-extrabold text-slate-900">
                            ₹{item.refundAmount ?? 0}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            Recorded refund amount
                          </p>

                          <div className="mt-4 border-t border-slate-200 pt-3">
                            <p className="text-xs text-slate-500">
                              Request Status
                            </p>
                            <p className="mt-1 text-sm font-bold text-slate-800">
                              {item.cancellationStatus || "Unknown"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {item.cancellationStatus === "Requested" && (
                        <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                          <p className="text-sm font-medium text-slate-600">
                            This request is waiting for admin review.
                          </p>

                          <div className="flex flex-wrap gap-3">
                            <button
                              onClick={() =>
                                updateStatus(item._id, "Approved")
                              }
                              disabled={updatingId !== null}
                              className="flex-1 rounded-xl bg-green-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                            >
                              {updatingId === item._id
                                ? "Updating..."
                                : "✓ Approve"}
                            </button>

                            <button
                              onClick={() =>
                                updateStatus(item._id, "Rejected")
                              }
                              disabled={updatingId !== null}
                              className="flex-1 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                            >
                              {updatingId === item._id
                                ? "Updating..."
                                : "✕ Reject"}
                            </button>
                          </div>
                        </div>
                      )}

                      {item.cancellationStatus !== "Requested" && (
                        <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 sm:px-7">
                          <p className="text-sm text-slate-500">
                            This request has already been processed.
                          </p>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default ManageCancellations;
