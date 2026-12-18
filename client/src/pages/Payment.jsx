
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function Payment() {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [simulateStatus, setSimulateStatus] = useState("Success");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const methods = [
    { name: "UPI", icon: "📱", description: "Google Pay, PhonePe, Paytm" },
    { name: "Card", icon: "💳", description: "Credit or Debit Card" },
    { name: "Net Banking", icon: "🏦", description: "Pay through your bank" },
    { name: "Wallet", icon: "👛", description: "Digital wallet payment" }
  ];

  const handlePayment = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const response = await API.post("/payments", {
        bookingId,
        paymentMethod,
        simulateStatus
      });

      if (simulateStatus === "Success") {
        setMessage("Payment successful! Your ticket is confirmed.");

        setTimeout(() => {
          navigate(`/booking-confirmation/${bookingId}`);
        }, 1500);
      } else {
        setError(
          response.data.message || "Payment failed. Please try again."
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Payment could not be processed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="bg-gradient-to-r from-blue-950 to-blue-800 px-5 py-12 text-center text-white">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-yellow-400">
          RailReserve Checkout
        </p>
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          Complete Your Payment
        </h1>
        <p className="mt-3 text-blue-200">
          One more step towards your journey.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <form
            onSubmit={handlePayment}
            className="rounded-2xl bg-white p-6 shadow-lg sm:p-8"
          >
            <div className="mb-7">
              <h2 className="text-2xl font-bold text-blue-950">
                Select Payment Method
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Choose your preferred payment option.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {methods.map((method) => (
                <label
                  key={method.name}
                  className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition ${
                    paymentMethod === method.name
                      ? "border-blue-700 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.name}
                    checked={paymentMethod === method.name}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="h-4 w-4 accent-blue-700"
                  />

                  <span className="text-3xl">{method.icon}</span>

                  <span>
                    <span className="block font-bold text-blue-950">
                      {method.name}
                    </span>
                    <span className="text-xs text-gray-500">
                      {method.description}
                    </span>
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-yellow-300 bg-yellow-50 p-5">
              <h3 className="font-bold text-blue-950">
                Payment Simulation
              </h3>

              <p className="mt-1 text-sm text-gray-600">
                Select the outcome to test the payment system.
              </p>

              <select
                value={simulateStatus}
                onChange={(e) => setSimulateStatus(e.target.value)}
                className="mt-4 w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-blue-600"
              >
                <option value="Success">
                  Simulate Successful Payment
                </option>
                <option value="Failed">
                  Simulate Failed Payment
                </option>
              </select>

              <p className="mt-3 text-xs text-gray-500">
                This is a demonstration system. No real money will be
                transferred.
              </p>
            </div>

            {message && (
              <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4 font-semibold text-green-700">
                {message}
              </div>
            )}

            {error && (
              <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 font-semibold text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-8 w-full rounded-xl bg-yellow-400 py-4 font-bold text-blue-950 shadow-md transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Processing Payment..." : "Confirm & Make Payment →"}
            </button>
          </form>
        </div>

        <div>
          <div className="rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="border-b border-gray-200 pb-4 text-xl font-bold text-blue-950">
              Payment Information
            </h2>

            <div className="space-y-5 py-5">
              <div>
                <p className="text-sm text-gray-500">Booking Reference</p>
                <p className="mt-1 break-all font-semibold text-blue-950">
                  {bookingId}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Selected Payment Method</p>
                <p className="mt-1 font-semibold text-blue-950">
                  {paymentMethod}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Payment Status</p>
                <p className="mt-1 font-semibold text-yellow-600">
                  Awaiting Payment
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-blue-50 p-4">
              <p className="font-bold text-blue-950">
                <span className="mr-2">🔒</span>
                Secure Checkout
              </p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Your payment is processed through the RailReserve
                demonstration system.
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-gray-200 bg-white p-5">
            <p className="font-bold text-blue-950">
              Need Help?
            </p>
            <p className="mt-2 text-sm text-gray-500">
              If your payment fails, you can try again using the same
              booking reference.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
