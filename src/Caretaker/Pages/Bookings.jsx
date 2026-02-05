import React, { useEffect, useState } from "react";
import CaretakerHeader from "../Components/CaretakerHeader";
import CaretakerFooter from "../Components/CaretakerFooter";
import {
  getFinishedBookingsAPI,
  getUpcomingBookingsAPI,
  updateBookingAPI,
} from "../../services/allAPI";

function Bookings() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [upcoming, setUpcoming] = useState([]);
  const [finished, setFinished] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [token, setToken] = useState("");

  // ✅ Fetch token from sessionStorage (set during login)
  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    if (storedToken) setToken(storedToken);
  }, []);

  // Fetch bookings from backend
  useEffect(() => {
    const fetchBookings = async () => {
      if (!token) return; // wait until token is available

      try {
        setLoading(true);
        setError("");

        const reqHeader = { Authorization: `Bearer ${token}` };

        const [upcomingRes, finishedRes] = await Promise.all([
          getUpcomingBookingsAPI(reqHeader),   // caretaker upcoming bookings
          getFinishedBookingsAPI(reqHeader),   // caretaker finished bookings
        ]);

        setUpcoming(upcomingRes.data || []);
        setFinished(finishedRes.data || []);

        setLoading(false);
      } catch (err) {
        setError("Failed to load bookings");
        setLoading(false);
        console.error(err);
      }
    };

    fetchBookings();
  }, [token]);

  // Handler to mark booking as finished
  const handleFinish = async (bookingId) => {
    const booking = upcoming.find((b) => b._id === bookingId);
    if (!booking) return;

    try {
      const reqHeader = { Authorization: `Bearer ${token}` };

      // Update backend status
      await updateBookingAPI(bookingId, "finished", reqHeader);

      // Update local state
      setUpcoming((prev) => prev.filter((b) => b._id !== bookingId));
      setFinished((prev) => [...prev, { ...booking, status: "finished" }]);
    } catch (err) {
      console.error("Failed to mark booking finished", err);
    }
  };

  // Reusable booking card
  const BookingCard = ({ booking, type }) => (
    <div className="border p-6 rounded shadow bg-white">
      <h3 className="text-xl font-bold text-[#4DB6AC] mb-2">
        Patient: {booking.patientName}
      </h3>
      <p>Hospital: {booking.hospitalName}</p>
      <p>Date: {booking.date}</p>
      <p>Service: {booking.service}</p>
      <p>Duration: {booking.duration}</p>
      <p className="font-semibold mt-2">Status: {booking.status}</p>

      {type === "upcoming" && (
        <button
          onClick={() => handleFinish(booking._id)}
          className="mt-4 border bg-[#FF8A65] text-white px-4 py-2 rounded hover:bg-white hover:text-black"
        >
          Mark Finished
        </button>
      )}
    </div>
  );

  return (
    <>
      <CaretakerHeader />

      <div className="text-center py-10">
        <h1 className="text-4xl font-bold text-[#FF8A65]">My Bookings</h1>
        <p className="mt-2">Manage your upcoming and finished bookings.</p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center space-x-6 mt-6">
        {["upcoming", "finished"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded font-bold ${
              activeTab === tab
                ? "bg-[#FF8A65] text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {tab === "upcoming" ? "Upcoming" : "Finished"}
          </button>
        ))}
      </div>

      {/* Booking list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 px-10">
        {loading && <p>Loading bookings...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {activeTab === "upcoming" &&
          (upcoming.length ? (
            upcoming.map((b) => (
              <BookingCard key={b._id} booking={b} type="upcoming" />
            ))
          ) : (
            <p>No upcoming bookings</p>
          ))}

        {activeTab === "finished" &&
          (finished.length ? (
            finished.map((b) => (
              <BookingCard key={b._id} booking={b} type="finished" />
            ))
          ) : (
            <p>No finished bookings</p>
          ))}
      </div>

      <CaretakerFooter />
    </>
  );
}

export default Bookings;
