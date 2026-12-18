
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get("/admin/dashboard");
        setStats(response.data.stats || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load dashboard statistics."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const dashboardCards = [
    {
      title: "Total Users",
      value: stats?.totalUsers ?? 0,
      icon: "👥",
      description: "Registered accounts",
      color: "from-blue-500 to-blue-700"
    },
    {
      title: "Total Trains",
      value: stats?.totalTrains ?? 0,
      icon: "🚆",
      description: "Available train records",
      color: "from-emerald-500 to-emerald-700"
    },
    {
      title: "Total Bookings",
      value: stats?.totalBookings ?? 0,
      icon: "🎫",
      description: "Booking records",
      color: "from-amber-500 to-orange-600"
    },
    {
      title: "Total Revenue",
      value: `₹${stats?.totalRevenue ?? 0}`,
      icon: "💰",
      description: "Recorded payment revenue",
      color: "from-purple-500 to-purple-700"
    }
  ];

  const managementLinks = [
    {
      title: "Manage Bookings",
      description: "View and monitor customer bookings.",
      icon: "🎫",
      path: "/admin/bookings",
      color: "bg-blue-100 text-blue-800"
    },
    {
      title: "Manage Trains",
      description: "Add, update and manage train details.",
      icon: "🚆",
      path: "/admin/trains",
      color: "bg-amber-100 text-amber-800"
    },
    {
      title: "Manage Cancellations",
      description: "Review and process cancellation requests.",
      icon: "↩️",
      path: "/admin/cancellations",
      color: "bg-red-100 text-red-800"
    },
    {
      title: "Manage Users",
      description: "View registered customers and admins.",
      icon: "👥",
      path: "/admin/users",
      color: "bg-purple-100 text-purple-800"
    },
    {
      title: "Manage Payments",
      description: "Monitor payment transactions and status.",
      icon: "💳",
      path: "/admin/payments",
      color: "bg-emerald-100 text-emerald-800"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Dashboard Header */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 px-5 py-10 text-white sm:px-8 sm:py-14">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-yellow-400">
            RailReserve Administration
          </p>

          <h1 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Admin Dashboard
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-200 sm:text-base">
            Welcome to your control center. Monitor platform activity,
            manage railway operations and oversee customer transactions.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-700 bg-blue-900/60 px-4 py-2 text-sm text-blue-100">
            <span className="h-2 w-2 rounded-full bg-green-400"></span>
            Administration Panel Active
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        {/* Statistics */}
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-slate-900">
            Platform Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            A quick summary of your RailReserve platform.
          </p>
        </div>

        {loading ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <p className="font-medium text-slate-600">
              Loading dashboard statistics...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center text-red-700">
            {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {dashboardCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-500">
                    {card.title}
                  </p>

                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${card.color} text-2xl shadow-sm`}>
                    {card.icon}
                  </div>
                </div>

                <h3 className="mt-5 break-words text-3xl font-extrabold text-slate-900 sm:text-4xl">
                  {card.value}
                </h3>

                <p className="mt-2 text-xs text-slate-500">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Management Section */}
        <section className="mt-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Management Center
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Access and manage different areas of the platform.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {managementLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${item.color}`}>
                    {item.icon}
                  </div>

                  <span className="text-xl text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-700">
                    →
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

                <p className="mt-5 text-sm font-bold text-blue-800">
                  Open Section →
                </p>
              </Link>
            ))}
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 py-6 text-center text-sm text-slate-500">
          RailReserve Admin Panel · Train Reservation Management System
        </footer>
      </main>
    </div>
  );
}

export default AdminDashboard;
