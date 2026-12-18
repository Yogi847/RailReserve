
import { useEffect, useState } from "react";
import API from "../services/api";

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await API.get("/admin/users");
        setUsers(response.data.users || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load users."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const totalUsers = users.length;
  const adminUsers = users.filter(
    (user) => user.role?.toLowerCase() === "admin"
  ).length;
  const customerUsers = users.filter(
    (user) => user.role?.toLowerCase() !== "admin"
  ).length;

  const filteredUsers = users.filter((user) => {
    const search = searchTerm.toLowerCase();

    return (
      user.name?.toLowerCase().includes(search) ||
      user.email?.toLowerCase().includes(search) ||
      user.phone?.toLowerCase().includes(search) ||
      user.role?.toLowerCase().includes(search)
    );
  });

  const getRoleStyle = (role) => {
    return role?.toLowerCase() === "admin"
      ? "bg-purple-100 text-purple-700"
      : "bg-blue-100 text-blue-700";
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 px-5 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-yellow-400">
            Admin Control Panel
          </p>

          <h1 className="text-3xl font-extrabold sm:text-4xl">
            Manage Users
          </h1>

          <p className="mt-3 max-w-2xl text-sm text-blue-200 sm:text-base">
            View and monitor registered customers and administrators
            across RailReserve.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-10">

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Total Users
            </p>
            <h2 className="mt-2 text-3xl font-bold text-blue-950">
              {loading ? "..." : totalUsers}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              All registered accounts
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Customers
            </p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {loading ? "..." : customerUsers}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Registered customer accounts
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Administrators
            </p>
            <h2 className="mt-2 text-3xl font-bold text-purple-600">
              {loading ? "..." : adminUsers}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Admin accounts
            </p>
          </div>
        </div>

        {/* User List */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-blue-950">
                Registered Users
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View account information and user roles.
              </p>
            </div>

            <div className="w-full sm:max-w-xs">
              <input
                type="text"
                placeholder="Search name, email, phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="p-5">

            {loading ? (
              <div className="py-12 text-center text-slate-500">
                Loading users...
              </div>
            ) : error ? (
              <div className="rounded-xl bg-red-50 p-5 text-center text-red-600">
                {error}
              </div>
            ) : users.length === 0 ? (
              <div className="py-12 text-center">
                <div className="text-5xl">👥</div>
                <h3 className="mt-4 text-xl font-bold text-blue-950">
                  No Users Found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Registered users will appear here.
                </p>
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="py-10 text-center text-slate-500">
                No users match your search.
              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full text-left">
                    <thead className="bg-blue-950 text-sm text-white">
                      <tr>
                        <th className="rounded-l-lg p-4">Name</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">Phone</th>
                        <th className="rounded-r-lg p-4">Role</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredUsers.map((user) => (
                        <tr
                          key={user._id}
                          className="border-b border-slate-100 transition hover:bg-blue-50"
                        >
                          <td className="p-4 font-semibold text-slate-800">
                            {user.name}
                          </td>

                          <td className="p-4 text-sm text-slate-600">
                            {user.email}
                          </td>

                          <td className="p-4 text-sm text-slate-600">
                            {user.phone || "Not provided"}
                          </td>

                          <td className="p-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${getRoleStyle(user.role)}`}
                            >
                              {user.role}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="space-y-4 md:hidden">
                  {filteredUsers.map((user) => (
                    <div
                      key={user._id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="break-words font-bold text-blue-950">
                            {user.name}
                          </h3>
                          <p className="mt-1 break-all text-sm text-slate-500">
                            {user.email}
                          </p>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold capitalize ${getRoleStyle(user.role)}`}
                        >
                          {user.role}
                        </span>
                      </div>

                      <div className="mt-4 border-t border-slate-200 pt-3">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                          Phone Number
                        </p>
                        <p className="mt-1 text-sm text-slate-700">
                          {user.phone || "Not provided"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {!loading && !error && users.length > 0 && (
            <div className="border-t border-slate-200 px-5 py-4">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-bold text-blue-950">
                  {filteredUsers.length}
                </span>{" "}
                of{" "}
                <span className="font-bold text-blue-950">
                  {totalUsers}
                </span>{" "}
                users
              </p>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          RailReserve Admin Panel · User Management
        </p>
      </div>
    </div>
  );
}

export default ManageUsers;
