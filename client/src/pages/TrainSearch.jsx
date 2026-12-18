
import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import searchBanner from "../assets/railreserve_search.png";
const stationNames = [
  "Hyderabad",
  "Hyderabad Deccan",
  "Secunderabad Junction",
  "Vijayawada Junction",
  "Visakhapatnam",
  "Guntur Junction",
  "Tirupati",
  "Warangal",
  "New Delhi",
  "Delhi Junction",
  "Mumbai Central",
  "Mumbai CST",
  "Chennai Central",
  "Bengaluru City",
  "Kolkata Howrah",
  "Pune",
  "Ahmedabad Junction",
  "Jaipur Junction",
  "Bhopal Junction",
  "Lucknow",
  "Patna Junction",
  "Kochi",
  "Thiruvananthapuram Central",
  "Nagpur",
  "Surat",
  "Amritsar",
  "Varanasi",
  "Mysuru Junction",
  "Coimbatore Junction",
  "Chandigarh",
  "Guntakal",
  "Kanniyakumari",
  "Chittoor",
  "Kacheguda"
];
function TrainSearch() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [source, setSource] = useState(searchParams.get("source") || "");
  const [destination, setDestination] = useState(searchParams.get("destination") || "");
  const [showSourceSuggestions, setShowSourceSuggestions] = useState(false);
const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false);
  const [journeyDate, setJourneyDate] = useState(searchParams.get("journeyDate") || "");

  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedTrainId, setSelectedTrainId] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [sortBy, setSortBy] = useState("default");
  const filteredSourceStations = stationNames.filter((station) =>
  station.toLowerCase().includes(source.toLowerCase())
);

const filteredDestinationStations = stationNames.filter((station) =>
  station.toLowerCase().includes(destination.toLowerCase())
);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (source.trim().toLowerCase() === destination.trim().toLowerCase()) {
      setError("Source and destination cannot be the same.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setTrains([]);
      setSelectedTrainId(null);
      setHasSearched(true);

      const response = await API.get("/trains/search", {
        params: {
          source: source.trim(),
          destination: destination.trim(),
          journeyDate
        }
      });

      setTrains(response.data.trains || response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to search trains. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
const sortedTrains = [...trains].sort((a, b) => {
  if (sortBy === "departure") {
    return a.departureTime.localeCompare(b.departureTime);
  }

  if (sortBy === "duration") {
    const getMinutes = (duration) => {
      const hours = Number(duration?.match(/(\d+)\s*h/i)?.[1] || 0);
      const minutes = Number(duration?.match(/(\d+)\s*m/i)?.[1] || 0);
      return hours * 60 + minutes;
    };

    return getMinutes(a.journeyDuration) - getMinutes(b.journeyDuration);
  }

  return 0;
});
  const toggleDetails = (trainId) => {
    setSelectedTrainId(
      selectedTrainId === trainId ? null : trainId
    );
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-5 py-12 text-center text-white">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-yellow-400">
          RailReserve
        </p>

        <h1 className="text-4xl font-extrabold md:text-5xl">
          Find Your Train
        </h1>

        <p className="mt-4 text-blue-200">
          Search trains and plan your next journey.
        </p>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-10">

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="grid grid-cols-1 gap-5 rounded-2xl bg-white p-6 shadow-lg md:grid-cols-2 lg:grid-cols-4 lg:p-8"
        >
          <div className="relative">
  <label className="mb-2 block font-semibold text-slate-700">
    From Station
  </label>

  <input
    type="text"
    value={source}
    onChange={(e) => {
      setSource(e.target.value);
      setShowSourceSuggestions(true);
    }}
    onFocus={() => setShowSourceSuggestions(true)}
    onBlur={() => setTimeout(() => setShowSourceSuggestions(false), 150)}
    placeholder="Search source station"
    autoComplete="off"
    className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
    required
  />

  {showSourceSuggestions && source.trim() !== "" && (
    <div className="absolute z-50 mt-1 max-h-52 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-lg">
      {filteredSourceStations.length > 0 ? (
        filteredSourceStations.map((station) => (
          <button
            key={station}
            type="button"
            onMouseDown={() => {
              setSource(station);
              setShowSourceSuggestions(false);
            }}
            className="block w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-blue-50"
          >
             {station}
          </button>
        ))
      ) : (
        <p className="px-4 py-3 text-sm text-slate-500">
          No matching station found.
        </p>
      )}
    </div>
  )}
</div>

        <div className="relative">
  <label className="mb-2 block font-semibold text-slate-700">
    To Station
  </label>

  <input
    type="text"
    value={destination}
    onChange={(e) => {
      setDestination(e.target.value);
      setShowDestinationSuggestions(true);
    }}
    onFocus={() => setShowDestinationSuggestions(true)}
    onBlur={() => setTimeout(() => setShowDestinationSuggestions(false), 150)}
    placeholder="Search destination station"
    autoComplete="off"
    className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
    required
  />

  {showDestinationSuggestions && destination.trim() !== "" && (
    <div className="absolute z-50 mt-1 max-h-52 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-lg">
      {filteredDestinationStations.length > 0 ? (
        filteredDestinationStations.map((station) => (
          <button
            key={station}
            type="button"
            onMouseDown={() => {
              setDestination(station);
              setShowDestinationSuggestions(false);
            }}
            className="block w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-blue-50"
          >
             {station}
          </button>
        ))
      ) : (
        <p className="px-4 py-3 text-sm text-slate-500">
          No matching station found.
        </p>
      )}
    </div>
  )}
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
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-yellow-400 p-3 font-bold text-blue-950 transition hover:bg-yellow-300 disabled:opacity-60"
            >
              {loading ? "Searching..." : "Search Trains →"}
            </button>
          </div>
        </form>

        {/* Error */}
        {error && (
          <div className="mt-6 rounded-lg bg-red-50 p-4 text-center text-red-600">
            {error}
          </div>
        )}

        {/* Results Heading */}
        {trains.length > 0 && (
          <div className="mb-6 mt-12">
            <h2 className="text-2xl font-bold text-slate-900">
              Available Trains
            </h2>

            <p className="mt-2 text-slate-500">
              Found {trains.length} train(s) for your journey.
            </p>
          </div>
        )}
        {/* Sort Trains */}
{trains.length > 0 && (
  <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
    <p className="font-semibold text-slate-700">
      Sort trains by:
    </p>

    <select
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
      className="rounded-lg border border-slate-300 bg-white px-4 py-3 font-medium text-slate-700 outline-none focus:border-blue-600"
    >
      <option value="default">Recommended</option>
      <option value="departure">Earliest Departure</option>
      <option value="duration">Shortest Journey</option>
    </select>
  </div>
)}


        {/* Loading */}
        {loading && (
          <div className="py-12 text-center text-lg font-semibold text-blue-900">
            Searching for available trains...
          </div>
        )}

        {/* Compact Train Cards */}
        <div className="mt-8 space-y-5">
          {trains.map((train) => (
            <div
              key={train._id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
            >

              {/* Train Summary */}
              <div className="p-5 sm:p-6">

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-xl font-bold text-blue-950">
                      {train.trainName}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Train Number: {train.trainNumber}
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800">
                    Express Train
                  </span>
                </div>

                {/* Route Summary */}
                <div className="mt-6 grid grid-cols-1 items-center gap-5 sm:grid-cols-3">

                  <div>
                    <p className="text-sm text-slate-500">
                      Departure
                    </p>

                    <h3 className="mt-1 text-2xl font-bold text-blue-950">
                      {train.departureTime}
                    </h3>

                    <p className="mt-1 font-semibold text-slate-700">
                      {train.source}
                    </p>
                  </div>

                  <div className="text-center">
                    <p className="text-sm text-slate-500">
                      Journey Duration
                    </p>

                    <p className="mt-1 font-bold text-slate-700">
                      {train.journeyDuration}
                    </p>

                    <div className="mt-3 flex items-center gap-2">
                      <div className="h-px flex-1 bg-slate-300"></div>
                      <span className="text-xl">🚆</span>
                      <div className="h-px flex-1 bg-slate-300"></div>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-sm text-slate-500">
                      Arrival
                    </p>

                    <h3 className="mt-1 text-2xl font-bold text-blue-950">
                      {train.arrivalTime}
                    </h3>

                    <p className="mt-1 font-semibold text-slate-700">
                      {train.destination}
                    </p>
                  </div>

                </div>
{/* Quick Seat Availability */}
<div className="mt-5 flex flex-wrap gap-3">
  {train.classes?.map((coach, index) => (
    <span
      key={`${coach.classType}-${index}`}
      className={`rounded-full px-3 py-2 text-sm font-semibold ${
        coach.availableSeats === 0
          ? "bg-red-100 text-red-700"
          : coach.availableSeats <= 20
          ? "bg-orange-100 text-orange-700"
          : "bg-green-100 text-green-700"
      }`}
    >
      {coach.classType}: {
        coach.availableSeats === 0
          ? "Sold Out"
          : `${coach.availableSeats} seats`
      }
    </span>
  ))}
</div>
                {/* View Details Button */}
                <div className="mt-6 flex justify-end border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => toggleDetails(train._id)}
                    className="rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
                  >
                    {selectedTrainId === train._id
                      ? "Hide Details ↑"
                      : "View Details ↓"}
                  </button>
                </div>

              </div>

              {/* Expanded Train Details */}
              {selectedTrainId === train._id && (
                <div className="border-t border-slate-200 bg-slate-50 p-5 sm:p-6">

                  <h3 className="mb-5 text-xl font-bold text-blue-950">
                    Train Details
                  </h3>

                  {/* Journey Details */}
                  <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    <div className="rounded-xl bg-white p-4">
                      <p className="text-sm text-slate-500">
                        Train Name
                      </p>
                      <p className="mt-1 font-bold text-slate-800">
                        {train.trainName}
                      </p>
                    </div>

                    <div className="rounded-xl bg-white p-4">
                      <p className="text-sm text-slate-500">
                        Train Number
                      </p>
                      <p className="mt-1 font-bold text-slate-800">
                        {train.trainNumber}
                      </p>
                    </div>

                    <div className="rounded-xl bg-white p-4">
                      <p className="text-sm text-slate-500">
                        Journey Date
                      </p>
                      <p className="mt-1 font-bold text-slate-800">
                        {journeyDate}
                      </p>
                    </div>

                    <div className="rounded-xl bg-white p-4">
                      <p className="text-sm text-slate-500">
                        From
                      </p>
                      <p className="mt-1 font-bold text-slate-800">
                        {train.source}
                      </p>
                    </div>

                    <div className="rounded-xl bg-white p-4">
                      <p className="text-sm text-slate-500">
                        To
                      </p>
                      <p className="mt-1 font-bold text-slate-800">
                        {train.destination}
                      </p>
                    </div>

                    <div className="rounded-xl bg-white p-4">
                      <p className="text-sm text-slate-500">
                        Duration
                      </p>
                      <p className="mt-1 font-bold text-slate-800">
                        {train.journeyDuration}
                      </p>
                    </div>

                  </div>

                  {/* Coach Classes */}
                  <h3 className="mb-4 text-lg font-bold text-slate-800">
                    Available Coach Classes
                  </h3>

                  {train.classes?.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {train.classes.map((coach, index) => (
                        <div
                          key={`${coach.classType}-${index}`}
                          className="rounded-xl border border-slate-200 bg-white p-5"
                        >
                          <p className="text-lg font-bold text-blue-950">
                            {coach.classType}
                          </p>

                          <div className="mt-4">
                            <p className="text-sm text-slate-500">
                              Available Seats
                            </p>

                            <p className={`font-bold ${
  coach.availableSeats === 0
    ? "text-red-600"
    : coach.availableSeats <= 20
    ? "text-orange-600"
    : "text-green-700"
}`}>
  {coach.availableSeats === 0
    ? "Sold Out"
    : coach.availableSeats <= 20
    ? `Filling Fast - ${coach.availableSeats} seats`
    : `${coach.availableSeats} seats available`}
</p>
                          </div>

                          <div className="mt-3">
                            <p className="text-sm text-slate-500">
                              Ticket Fare
                            </p>

                            <p className="text-xl font-bold text-slate-900">
                              ₹{coach.fare}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-lg bg-white p-4 text-sm text-slate-500">
                      Coach class information is unavailable.
                    </p>
                  )}

                  {/* Book Now */}
                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => navigate(`/booking/${train._id}`)}
                      className="w-full rounded-lg bg-yellow-400 px-8 py-3 font-bold text-blue-950 transition hover:bg-yellow-300 sm:w-auto"
                    >
                      Book This Train →
                    </button>
                  </div>

                </div>
              )}

            </div>
          ))}
        </div>

        {/* No Results */}
        {!loading && hasSearched && trains.length === 0 && !error && (
          <div className="mt-10 rounded-2xl bg-white px-6 py-14 text-center shadow-sm">
            <div className="mb-4 text-5xl">🚆</div>

            <h3 className="text-xl font-bold text-slate-800">
              No Trains Found
            </h3>

            <p className="mt-3 text-slate-500">
              No trains are available for this route. Try different stations or another date.
            </p>
          </div>
        )}

        {/* Initial State */}
{!hasSearched && !loading && (
  <div className="mt-10 overflow-hidden rounded-2xl bg-white shadow-sm">
    <div className="relative h-64 md:h-80">
      <img
        src={searchBanner}
        alt="Indian train travelling through scenic countryside"
        className="h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent"></div>

      <div className="absolute inset-0 flex flex-col justify-center px-8 text-left md:px-14">
        <div className="mb-4 h-1 w-16 rounded-full bg-yellow-400"></div>

        <h3 className="max-w-lg text-3xl font-extrabold text-white md:text-4xl">
          Find Your Next Journey
        </h3>

        <p className="mt-4 max-w-md text-sm leading-6 text-white/90 md:text-base">
          Enter your journey details above to find available trains
          and plan your next adventure.
        </p>
      </div>
    </div>
  </div>
)}

      </main>
    </div>
  );
}

export default TrainSearch;
