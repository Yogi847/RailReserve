
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function ManageTrains() {
  const initialFormData = {
    trainNumber: "",
    trainName: "",
    source: "",
    destination: "",
    departureTime: "",
    arrivalTime: "",
    journeyDuration: "",
    classType: "SL",
    totalSeats: "",
    fare: ""
  };

  const [formData, setFormData] = useState(initialFormData);
  const [trains, setTrains] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const fetchTrains = async () => {
    try {
      setFetching(true);
      const response = await API.get("/trains");
      setTrains(response.data.trains || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to fetch trains."
      );
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchTrains();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Load selected train into the form
  const handleEdit = (train) => {
    const coach = train.classes?.[0] || {};

    setFormData({
      trainNumber: train.trainNumber || "",
      trainName: train.trainName || "",
      source: train.source || "",
      destination: train.destination || "",
      departureTime: train.departureTime || "",
      arrivalTime: train.arrivalTime || "",
      journeyDuration: train.journeyDuration || "",
      classType: coach.classType || "SL",
      totalSeats: String(coach.totalSeats ?? ""),
      fare: String(coach.fare ?? "")
    });

    setEditingId(train._id);
    setMessage("");
    setError("");

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth"
    });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(initialFormData);
    setMessage("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");
      setError("");

      const {
        classType,
        totalSeats,
        fare,
        ...trainDetails
      } = formData;

      const trainData = {
        ...trainDetails,
        classes: [
          {
            classType,
            totalSeats: Number(totalSeats),
            availableSeats: Number(totalSeats),
            fare: Number(fare)
          }
        ]
      };

      if (editingId) {
        await API.put(`/trains/${editingId}`, trainData);
        setMessage("Train details updated successfully!");
        setEditingId(null);
      } else {
        await API.post("/trains", trainData);
        setMessage("Train added successfully!");
      }

      setFormData(initialFormData);
      await fetchTrains();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save train details."
      );
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "trainNumber", label: "Train Number", placeholder: "e.g. 12723" },
    { name: "trainName", label: "Train Name", placeholder: "e.g. Telangana Express" },
    { name: "source", label: "Source Station", placeholder: "e.g. Hyderabad" },
    { name: "destination", label: "Destination Station", placeholder: "e.g. New Delhi" },
    { name: "departureTime", label: "Departure Time", placeholder: "e.g. 06:00" },
    { name: "arrivalTime", label: "Arrival Time", placeholder: "e.g. 04:00" },
    { name: "journeyDuration", label: "Journey Duration", placeholder: "e.g. 22h" }
  ];

  const inputStyle =
    "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100";

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 px-5 py-10 text-white sm:px-8 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-yellow-400">
            RailReserve Administration
          </p>

          <h1 className="text-3xl font-extrabold sm:text-4xl">
            Manage Trains
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-200 sm:text-base">
            View, update and add train services to RailReserve.
          </p>

          <Link
            to="/admin"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-yellow-400 transition hover:text-yellow-300"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </section>

      <main className="mx-auto max-w-5xl space-y-8 px-5 py-8 sm:px-8 sm:py-10">

        {/* Existing Trains */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-6 sm:px-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Previously Added Trains
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View and edit existing train services.
              </p>
            </div>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-800">
              {trains.length} Trains
            </span>
          </div>

          <div className="space-y-4 p-5 sm:p-7">

            {fetching ? (
              <p className="py-8 text-center text-slate-500">
                Loading trains...
              </p>
            ) : trains.length === 0 ? (
              <div className="rounded-xl bg-slate-50 px-4 py-10 text-center">
                <p className="text-3xl">🚆</p>
                <h3 className="mt-3 font-bold text-slate-800">
                  No trains added yet
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Add your first train using the form below.
                </p>
              </div>
            ) : (
              trains.map((train) => (
                <div
                  key={train._id}
                  className="rounded-xl border border-slate-200 p-5 transition hover:border-blue-300 hover:shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {train.trainNumber} – {train.trainName}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {train.source} → {train.destination}
                      </p>
                    </div>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                      Active
                    </span>
                  </div>

                  <div className="my-4 grid grid-cols-2 gap-4 rounded-lg bg-slate-50 p-4 sm:grid-cols-3">
                    <div>
                      <p className="text-xs text-slate-500">Departure</p>
                      <p className="mt-1 font-bold text-slate-800">
                        {train.departureTime}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">Arrival</p>
                      <p className="mt-1 font-bold text-slate-800">
                        {train.arrivalTime}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">Duration</p>
                      <p className="mt-1 font-bold text-slate-800">
                        {train.journeyDuration}
                      </p>
                    </div>
                  </div>

                  <h4 className="mb-3 text-sm font-bold text-slate-700">
                    Coach & Fare Details
                  </h4>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {(train.classes || []).map((coach, index) => (
                      <div
                        key={`${coach.classType}-${index}`}
                        className="rounded-lg border border-blue-100 bg-blue-50 p-4"
                      >
                        <p className="font-bold text-blue-950">
                          {coach.classType}
                        </p>

                        <div className="mt-2 flex flex-wrap justify-between gap-2 text-sm text-slate-600">
                          <span>
                            Seats: {coach.availableSeats}/{coach.totalSeats}
                          </span>
                          <span className="font-bold text-slate-900">
                            ₹{coach.fare}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex justify-end border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => handleEdit(train)}
                      className="rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-900"
                    >
                      ✎ Edit Train
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-slate-200 px-6 py-4 sm:px-8">
            <button
              type="button"
              onClick={fetchTrains}
              disabled={fetching}
              className="text-sm font-bold text-blue-700 hover:text-blue-900 disabled:opacity-50"
            >
              ↻ Refresh Train List
            </button>
          </div>
        </section>

        {/* Add / Edit Train Form */}
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="border-b border-slate-200 px-6 py-6 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  {editingId ? "Edit Train Details" : "Add New Train"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {editingId
                    ? "Modify the selected train information."
                    : "Enter the train information below."}
                </p>
              </div>

              <span className="rounded-full bg-blue-100 px-4 py-2 text-xs font-bold text-blue-800">
                {editingId ? "EDIT MODE" : "NEW TRAIN"}
              </span>
            </div>
          </div>

          <div className="space-y-9 px-6 py-7 sm:px-8 sm:py-8">

            {/* Train Information */}
            <section>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-xl">
                  🚆
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Train Information
                  </h3>
                  <p className="text-xs text-slate-500">
                    Basic details of the train.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {fields.slice(0, 2).map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      {field.label} *
                    </label>
                    <input
                      type="text"
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      required
                      placeholder={field.placeholder}
                      className={inputStyle}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Route Information */}
            <section>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-xl">
                  📍
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Route Information
                  </h3>
                  <p className="text-xs text-slate-500">
                    Specify departure and destination stations.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {fields.slice(2, 4).map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      {field.label} *
                    </label>
                    <input
                      type="text"
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      required
                      placeholder={field.placeholder}
                      className={inputStyle}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Schedule */}
            <section>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl">
                  🕒
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Schedule Information
                  </h3>
                  <p className="text-xs text-slate-500">
                    Enter timings and journey duration.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {fields.slice(4).map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      {field.label} *
                    </label>
                    <input
                      type="text"
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      required
                      placeholder={field.placeholder}
                      className={inputStyle}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Class and Fare */}
            <section>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-xl">
                  🎫
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Coach & Fare Details
                  </h3>
                  <p className="text-xs text-slate-500">
                    Configure the available class and ticket pricing.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Coach Class *
                  </label>
                  <select
                    name="classType"
                    value={formData.classType}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="SL">Sleeper (SL)</option>
                    <option value="3A">AC 3 Tier (3A)</option>
                    <option value="2A">AC 2 Tier (2A)</option>
                    <option value="1A">AC First Class (1A)</option>
                    <option value="CC">Chair Car (CC)</option>
                    <option value="EC">Executive Chair Car (EC)</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Total Seats *
                  </label>
                  <input
                    type="number"
                    name="totalSeats"
                    value={formData.totalSeats}
                    onChange={handleChange}
                    min="1"
                    required
                    placeholder="e.g. 100"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Fare (₹) *
                  </label>
                  <input
                    type="number"
                    name="fare"
                    value={formData.fare}
                    onChange={handleChange}
                    min="0"
                    required
                    placeholder="e.g. 450"
                    className={inputStyle}
                  />
                </div>
              </div>
            </section>

            {/* Messages */}
            {message && (
              <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                ✓ {message}
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            {/* Submit */}
            <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  disabled={loading}
                  className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                >
                  Cancel Edit
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setFormData(initialFormData);
                  setMessage("");
                  setError("");
                }}
                className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
              >
                Clear Form
              </button>

              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-yellow-400 px-8 py-3 text-sm font-extrabold text-blue-950 shadow-sm transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? "Saving..."
                  : editingId
                    ? "Update Train"
                    : "+ Add Train"}
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}

export default ManageTrains;
