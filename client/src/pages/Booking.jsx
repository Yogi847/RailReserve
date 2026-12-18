
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function Booking() {
  const { trainId } = useParams();
  const navigate = useNavigate();

  const [train, setTrain] = useState(null);
  const [journeyDate, setJourneyDate] = useState("");
  const [coachClass, setCoachClass] = useState("SL");

  const [passengers, setPassengers] = useState([
    { name: "", age: "", gender: "Male" }
  ]);

  const [loading, setLoading] = useState(false);
  const [fetchingTrain, setFetchingTrain] = useState(true);
  const [error, setError] = useState("");

  // Fetch selected train
  useEffect(() => {
    const fetchTrain = async () => {
      try {
        const response = await API.get(`/trains/${trainId}`);
        setTrain(response.data.train || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load train details."
        );
      } finally {
        setFetchingTrain(false);
      }
    };

    fetchTrain();
  }, [trainId]);

  const selectedClass = train?.classes?.find(
    (item) => item.classType === coachClass
  );

  const totalFare = selectedClass
    ? selectedClass.fare * passengers.length
    : 0;

  const updatePassenger = (index, field, value) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    setPassengers(updated);
  };

  const addPassenger = () => {
    if (passengers.length < 6) {
      setPassengers([
        ...passengers,
        { name: "", age: "", gender: "Male" }
      ]);
    }
  };

  const removePassenger = (index) => {
    if (passengers.length > 1) {
      setPassengers(passengers.filter((_, i) => i !== index));
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!selectedClass) {
      setError("Please select an available coach class.");
      return;
    }

    if (passengers.length > selectedClass.availableSeats) {
      setError("Not enough seats are available in this class.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await API.post("/bookings", {
        trainId,
        journeyDate,
        coachClass,
        passengers: passengers.map((p) => ({
          ...p,
          age: Number(p.age)
        }))
      });

      navigate(`/payment/${response.data.booking._id}`);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create booking."
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetchingTrain) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <p className="text-lg font-semibold text-blue-950">
          Loading train details...
        </p>
      </div>
    );
  }

  if (!train) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
        <p className="text-center text-red-600">
          {error || "Train details could not be loaded."}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-5 py-10 text-center text-white">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-yellow-400">
          RailReserve
        </p>

        <h1 className="text-3xl font-extrabold md:text-4xl">
          Complete Your Booking
        </h1>

        <p className="mt-3 text-blue-200">
          Enter passenger details to reserve your journey.
        </p>
      </section>

      <main className="mx-auto max-w-5xl px-5 py-10">

        {/* Train Summary */}
        <div className="mb-8 overflow-hidden rounded-2xl bg-white shadow-md">
          <div className="bg-blue-950 px-6 py-4 text-white">
            <h2 className="text-xl font-bold">
              🚆 {train.trainName}
            </h2>
            <p className="mt-1 text-sm text-blue-200">
              Train Number: {train.trainNumber}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-3">
            <div>
              <p className="text-sm text-slate-500">From</p>
              <p className="mt-1 font-bold text-slate-900">
                {train.source}
              </p>
              <p className="text-blue-700">{train.departureTime}</p>
            </div>

            <div className="sm:text-center">
              <p className="text-sm text-slate-500">Journey Duration</p>
              <p className="mt-1 font-bold text-slate-900">
                {train.journeyDuration}
              </p>
            </div>

            <div className="sm:text-right">
              <p className="text-sm text-slate-500">To</p>
              <p className="mt-1 font-bold text-slate-900">
                {train.destination}
              </p>
              <p className="text-blue-700">{train.arrivalTime}</p>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <form
          onSubmit={handleBooking}
          className="rounded-2xl bg-white p-6 shadow-md md:p-8"
        >

          {/* Journey Details */}
          <div className="mb-8">
            <h2 className="mb-5 text-2xl font-bold text-blue-950">
              Journey Details
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Journey Date
                </label>

                <input
                  type="date"
                  value={journeyDate}
                  onChange={(e) => setJourneyDate(e.target.value)}
                  min={new Date().toLocaleDateString("en-CA")}
                  required
                  className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Coach Class
                </label>

                <select
                  value={coachClass}
                  onChange={(e) => setCoachClass(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >
                  {train.classes?.map((item) => (
                    <option
                      key={item.classType}
                      value={item.classType}
                      disabled={item.availableSeats <= 0}
                    >
                      {item.classType} - ₹{item.fare} per passenger
                      ({item.availableSeats} seats)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {selectedClass && (
              <div className="mt-4 rounded-lg bg-blue-50 p-4">
                <p className="font-semibold text-blue-950">
                  {selectedClass.classType} Class
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {selectedClass.availableSeats} seats available
                </p>
              </div>
            )}
          </div>

          {/* Passenger Details */}
          <div className="mb-8 border-t border-slate-100 pt-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-blue-950">
                  Passenger Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Add up to 6 passengers.
                </p>
              </div>

              <button
                type="button"
                onClick={addPassenger}
                disabled={passengers.length >= 6}
                className="rounded-lg bg-blue-100 px-4 py-2 font-semibold text-blue-800 transition hover:bg-blue-200 disabled:opacity-50"
              >
                + Add Passenger
              </button>
            </div>

            {passengers.map((passenger, index) => (
              <div
                key={index}
                className="mb-5 rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-bold text-slate-800">
                    Passenger {index + 1}
                  </h3>

                  {passengers.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePassenger(index)}
                      className="text-sm font-semibold text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={passenger.name}
                    onChange={(e) =>
                      updatePassenger(index, "name", e.target.value)
                    }
                    required
                    className="w-full rounded-lg border border-slate-300 bg-white p-3 outline-none focus:border-blue-600"
                  />

                  <input
                    type="number"
                    placeholder="Age"
                    min="1"
                    max="120"
                    value={passenger.age}
                    onChange={(e) =>
                      updatePassenger(index, "age", e.target.value)
                    }
                    required
                    className="w-full rounded-lg border border-slate-300 bg-white p-3 outline-none focus:border-blue-600"
                  />

                  <select
                    value={passenger.gender}
                    onChange={(e) =>
                      updatePassenger(index, "gender", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white p-3 outline-none focus:border-blue-600"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

          {/* Fare Summary */}
          <div className="mb-7 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <h3 className="font-bold text-blue-950">
              Fare Summary
            </h3>

            <div className="mt-4 flex justify-between text-slate-600">
              <span>Passengers</span>
              <span>{passengers.length}</span>
            </div>

            <div className="mt-2 flex justify-between text-slate-600">
              <span>Fare per passenger</span>
              <span>
                {selectedClass ? `₹${selectedClass.fare}` : "Unavailable"}
              </span>
            </div>

            <div className="mt-4 flex justify-between border-t border-blue-200 pt-4 text-lg font-extrabold text-blue-950">
              <span>Estimated Total</span>
              <span>₹{totalFare}</span>
            </div>

            <p className="mt-2 text-xs text-slate-500">
              Final fare is confirmed by the server when the booking is created.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 rounded-lg bg-red-50 p-4 text-red-600">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || !selectedClass || selectedClass.availableSeats < passengers.length}
            className="w-full rounded-lg bg-yellow-400 py-4 font-bold text-blue-950 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Processing Booking..." : "Continue to Payment →"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default Booking;
