
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkStyle =
    "text-sm font-semibold text-blue-100 transition hover:text-yellow-400 md:text-base";

  return (
    <nav className="w-full bg-blue-950 text-white shadow-lg">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide text-white"
        >
          Rail<span className="text-yellow-400">Reserve</span>
        </Link>

        {/* Navigation links */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">

          <Link to="/" className={linkStyle}>
            Home
          </Link>

          <Link to="/trains" className={linkStyle}>
            Search Trains
          </Link>

          {isAuthenticated ? (
            <>
              {isAdmin ? (
                <Link to="/admin" className={linkStyle}>
                  Admin Dashboard
                </Link>
              ) : (
                <Link to="/bookings" className={linkStyle}>
                  My Bookings
                </Link>
              )}

              <span className="max-w-32 truncate text-sm text-blue-200">
                {user?.name}
              </span>

              <button
                onClick={handleLogout}
                className="rounded-lg bg-yellow-400 px-5 py-2 text-sm font-bold text-blue-950 transition hover:bg-yellow-300"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={linkStyle}>
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-yellow-400 px-5 py-2 text-sm font-bold text-blue-950 transition hover:bg-yellow-300"
              >
                Register
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
