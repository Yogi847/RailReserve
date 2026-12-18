import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import TrainSearch from "./pages/TrainSearch";
import Booking from "./pages/Booking";
import ProtectedRoute from "./components/ProtectedRoute";
import Payment from "./pages/Payment";
import BookingConfirmation from "./pages/BookingConfirmation";
import MyBookings from "./pages/MyBookings";
import Cancellation from "./pages/Cancellation";
import AdminDashboard from "./pages/AdminDashboard";
import ManageTrains from "./pages/ManageTrains";
import ManageBookings from "./pages/ManageBookings";
import ManageCancellations from "./pages/ManageCancellations";
import ManageUsers from "./pages/ManageUsers";
import ManagePayments from "./pages/ManagePayments";

function HomePage() {
    const navigate = useNavigate();

  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [journeyDate, setJourneyDate] = useState("");

  const handleHomeSearch = (e) => {
    e.preventDefault();

    if (source.trim().toLowerCase() === destination.trim().toLowerCase()) {
      alert("Source and destination cannot be the same.");
      return;
    }

    navigate(
      `/trains?source=${encodeURIComponent(source.trim())}&destination=${encodeURIComponent(destination.trim())}&journeyDate=${encodeURIComponent(journeyDate)}`
    );
  };
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white">
        <div className="absolute -top-24 -right-20 h-80 w-80 rounded-full bg-blue-500 opacity-10 blur-3xl"></div>
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-400 opacity-10 blur-3xl"></div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center md:py-32">
          <p className="mb-5 inline-block rounded-full border border-blue-300/30 bg-white/10 px-5 py-2 text-sm font-medium text-blue-200">
            YOUR JOURNEY, OUR PRIORITY
          </p>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Your Journey
            <span className="block text-yellow-400">
              Begins Here.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-blue-100 md:text-xl">
            Discover destinations, find your perfect train and book
            your tickets with a simple and seamless experience.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/trains"
              className="rounded-lg bg-yellow-400 px-8 py-4 font-bold text-blue-950 shadow-lg transition hover:bg-yellow-300 hover:-translate-y-1"
            >
              Search Trains →
            </Link>

            <Link
              to="/register"
              className="rounded-lg border border-white/40 bg-white/10 px-8 py-4 font-semibold text-white transition hover:bg-white/20"
            >
              Create Account
            </Link>
          </div>

          <div className="mt-16 text-6xl md:text-7xl" aria-hidden="true">
            🚆
          </div>
        </div>
      </section>

      {/* Homepage Train Search */}
      <section className="relative z-10 mx-auto -mt-8 w-full max-w-6xl px-6">
        <div className="rounded-2xl bg-white p-6 shadow-xl md:p-9">
          <div className="mb-7 text-center">
            <h2 className="text-2xl font-extrabold text-blue-950 md:text-3xl">
              Where Would You Like to Go?
            </h2>
            <p className="mt-2 text-slate-500">
              Find your train and plan your next journey.
            </p>
          </div>

          <form
            onSubmit={handleHomeSearch}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
          >
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                From Station
              </label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="e.g. Hyderabad"
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                To Station
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. New Delhi"
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Journey Date
              </label>
              <input
                type="date"
                value={journeyDate}
                onChange={(e) => setJourneyDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full rounded-lg bg-yellow-400 p-3 font-bold text-blue-950 transition hover:bg-yellow-300"
              >
                Search Trains →
              </button>
            </div>
          </form>
        </div>
      </section>
+
      {/* Features Section */}
      <section className="flex-1 mx-auto w-full max-w-7xl px-6 py-20 lg:px-12">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
            Why RailReserve?
          </p>

          <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
            Everything You Need for a Better Journey
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            From searching trains to managing your reservations,
            enjoy a convenient booking experience.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-3xl">
              🚆
            </div>

            <h3 className="mb-3 text-xl font-bold text-slate-900">
              Easy Train Booking
            </h3>

            <p className="leading-relaxed text-slate-500">
              Search available trains, explore routes and reserve
              your tickets with ease.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-3xl">
              🔒
            </div>

            <h3 className="mb-3 text-xl font-bold text-slate-900">
              Secure Booking Process
            </h3>

            <p className="leading-relaxed text-slate-500">
              Experience a simple simulated payment process and
              receive your booking confirmation.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-100 text-3xl">
              🎫
            </div>

            <h3 className="mb-3 text-xl font-bold text-slate-900">
              Manage Your Tickets
            </h3>

            <p className="leading-relaxed text-slate-500">
              View booking history, track PNR details and request
              ticket cancellations conveniently.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 rounded-2xl bg-blue-950 px-6 py-12 text-center text-white md:px-12">
          <h2 className="text-2xl font-bold md:text-3xl">
            Ready for Your Next Journey?
          </h2>

          <p className="mt-4 text-blue-200">
            Start exploring trains and plan your journey today.
          </p>

          <Link
            to="/trains"
            className="mt-7 inline-block rounded-lg bg-yellow-400 px-8 py-3 font-bold text-blue-950 transition hover:bg-yellow-300"
          >
            Book Your Journey
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-7 text-center text-slate-300">
        <p className="font-semibold text-white">
          RailReserve
        </p>

        <p className="mt-2 text-sm">
          Making every journey simple and convenient.
        </p>

        <p className="mt-4 text-xs text-slate-500">
          © 2026 RailReserve. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/trains" element={<TrainSearch />} />

        <Route
          path="/booking/:trainId"
          element={
            <ProtectedRoute>
              <Booking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment/:bookingId"
          element={
            <ProtectedRoute>
              <Payment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking-confirmation/:bookingId"
          element={
            <ProtectedRoute>
              <BookingConfirmation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cancellation/:bookingId"
          element={
            <ProtectedRoute>
              <Cancellation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/trains"
          element={
            <ProtectedRoute adminOnly={true}>
              <ManageTrains />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute adminOnly={true}>
              <ManageBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/cancellations"
          element={
            <ProtectedRoute adminOnly={true}>
              <ManageCancellations />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute adminOnly={true}>
              <ManageUsers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/payments"
          element={
            <ProtectedRoute adminOnly={true}>
              <ManagePayments />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
