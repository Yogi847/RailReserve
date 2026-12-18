
import { useEffect, useState } from "react";
import API from "../services/api";

function ManagePayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const response = await API.get("/admin/payments");
        setPayments(response.data.payments || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load payments."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  const successfulPayments = payments.filter(
    (payment) => payment.paymentStatus?.toLowerCase() === "success"
  ).length;

  const failedPayments = payments.filter(
    (payment) => payment.paymentStatus?.toLowerCase() === "failed"
  ).length;

  const totalAmount = payments
    .filter((payment) => payment.paymentStatus?.toLowerCase() === "success")
    .reduce((total, payment) => total + Number(payment.amount || 0), 0);

  const filteredPayments = payments.filter((payment) => {
    const search = searchTerm.toLowerCase();

    return (
      payment.transactionId?.toLowerCase().includes(search) ||
      payment.booking?._id?.toLowerCase().includes(search) ||
      payment.paymentMethod?.toLowerCase().includes(search) ||
      payment.paymentStatus?.toLowerCase().includes(search)
    );
  });

  const getStatusStyle = (status) => {
    const value = status?.toLowerCase();

    if (value === "success") {
      return "bg-green-100 text-green-700";
    }

    if (value === "failed") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString("en-IN");

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "N/A";

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 px-5 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-yellow-400">
            Admin Control Panel
          </p>

          <h1 className="text-3xl font-extrabold sm:text-4xl">
            Manage Payments
          </h1>

          <p className="mt-3 max-w-2xl text-sm text-blue-200 sm:text-base">
            Monitor customer transactions and track payment activity
            across RailReserve.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-10">

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Total Transactions
            </p>
            <h2 className="mt-2 text-3xl font-bold text-blue-950">
              {loading ? "..." : payments.length}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              All payment records
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Successful Payments
            </p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {loading ? "..." : successfulPayments}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Completed transactions
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Failed Payments
            </p>
            <h2 className="mt-2 text-3xl font-bold text-red-600">
              {loading ? "..." : failedPayments}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Unsuccessful transactions
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Successful Amount
            </p>
            <h2 className="mt-2 break-words text-3xl font-bold text-blue-950">
              {loading ? "..." : `₹${formatAmount(totalAmount)}`}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              From successful payments only
            </p>
          </div>

        </div>

        {/* Transactions */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-blue-950">
                Payment Transactions
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review transaction details and payment status.
              </p>
            </div>

            <div className="w-full sm:max-w-xs">
              <input
                type="text"
                placeholder="Search transaction or booking..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="p-5">

            {loading ? (
              <div className="py-12 text-center text-slate-500">
                Loading payments...
              </div>
            ) : error ? (
              <div className="rounded-xl bg-red-50 p-5 text-center text-red-600">
                {error}
              </div>
            ) : payments.length === 0 ? (
              <div className="py-12 text-center">
                <div className="text-5xl">💳</div>
                <h3 className="mt-4 text-xl font-bold text-blue-950">
                  No Payments Found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Customer transactions will appear here.
                </p>
              </div>
            ) : filteredPayments.length === 0 ? (
              <div className="py-10 text-center text-slate-500">
                No transactions match your search.
              </div>
            ) : (
              <>

                {/* Desktop Table */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full text-left">
                    <thead className="bg-blue-950 text-sm text-white">
                      <tr>
                        <th className="rounded-l-lg p-4">Transaction ID</th>
                        <th className="p-4">Booking ID</th>
                        <th className="p-4">Amount</th>
                        <th className="p-4">Method</th>
                        <th className="p-4">Status</th>
                        <th className="rounded-r-lg p-4">Date</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredPayments.map((payment) => (
                        <tr
                          key={payment._id}
                          className="border-b border-slate-100 transition hover:bg-blue-50"
                        >
                          <td className="max-w-48 break-all p-4 text-sm font-semibold text-slate-800">
                            {payment.transactionId || "N/A"}
                          </td>

                          <td className="max-w-40 break-all p-4 text-xs text-slate-600">
                            {payment.booking?._id || "N/A"}
                          </td>

                          <td className="whitespace-nowrap p-4 font-bold text-blue-950">
                            ₹{formatAmount(payment.amount)}
                          </td>

                          <td className="p-4 text-sm capitalize text-slate-600">
                            {payment.paymentMethod || "N/A"}
                          </td>

                          <td className="p-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${getStatusStyle(payment.paymentStatus)}`}
                            >
                              {payment.paymentStatus || "Unknown"}
                            </span>
                          </td>

                          <td className="whitespace-nowrap p-4 text-sm text-slate-600">
                            {formatDate(payment.paymentDate)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="space-y-4 md:hidden">
                  {filteredPayments.map((payment) => (
                    <div
                      key={payment._id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Transaction ID
                          </p>
                          <p className="mt-1 break-all text-sm font-bold text-blue-950">
                            {payment.transactionId || "N/A"}
                          </p>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold capitalize ${getStatusStyle(payment.paymentStatus)}`}
                        >
                          {payment.paymentStatus || "Unknown"}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-200 pt-3">

                        <div>
                          <p className="text-xs text-slate-400">
                            Amount
                          </p>
                          <p className="mt-1 font-bold text-blue-950">
                            ₹{formatAmount(payment.amount)}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-400">
                            Payment Method
                          </p>
                          <p className="mt-1 text-sm capitalize text-slate-700">
                            {payment.paymentMethod || "N/A"}
                          </p>
                        </div>

                        <div className="col-span-2">
                          <p className="text-xs text-slate-400">
                            Booking ID
                          </p>
                          <p className="mt-1 break-all text-xs text-slate-700">
                            {payment.booking?._id || "N/A"}
                          </p>
                        </div>

                        <div className="col-span-2">
                          <p className="text-xs text-slate-400">
                            Payment Date
                          </p>
                          <p className="mt-1 text-sm text-slate-700">
                            {formatDate(payment.paymentDate)}
                          </p>
                        </div>

                      </div>
                    </div>
                  ))}
                </div>

              </>
            )}
          </div>

          {!loading && !error && payments.length > 0 && (
            <div className="border-t border-slate-200 px-5 py-4">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-bold text-blue-950">
                  {filteredPayments.length}
                </span>{" "}
                of{" "}
                <span className="font-bold text-blue-950">
                  {payments.length}
                </span>{" "}
                transactions
              </p>
            </div>
          )}

        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          RailReserve Admin Panel · Payment Management
        </p>

      </div>
    </div>
  );
}

export default ManagePayments;
