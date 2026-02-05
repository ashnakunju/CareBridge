import React, { useEffect, useState } from 'react';
import AdminHeader from '../Components/AdminHeader';
import {deleteBookingAPI, getBookingsAPI } from '../../services/allAPI';
import { toast } from 'react-toastify';

function ManageBooking() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const reqHeader = { Authorization: `Bearer ${token}` };
        const result = await getBookingsAPI(reqHeader);
        setBookings(result.data || []);
      } catch (err) {
        console.error("Error fetching bookings", err);
        setError("Failed to fetch bookings. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      const token = sessionStorage.getItem("token");
      const reqHeader = { Authorization: `Bearer ${token}` };
      await deleteBookingAPI(id, reqHeader);
      setBookings(prev => prev.filter(b => b._id !== id));
      toast.success("User deleted successfully")
    } catch (err) {
      console.error("Error deleting booking", err);
      setError("Failed to delete booking. Please try again.");
    }
  };

  return (
    <>
      <AdminHeader />
      <div className="text-center py-10 bg-[#F5F5F5]">
        <h1 className="text-4xl font-bold text-[#4DB6AC]">Manage Bookings</h1>
        <p className="text-gray-600 mt-2">
          View and manage all bookings across users and caretakers.
        </p>
      </div>

      <div className="px-10 py-6">
        {loading && <p className="text-center text-gray-500">Loading bookings...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !error && (
          <div className="overflow-x-auto bg-white shadow-md rounded-lg">
            {bookings.length === 0 ? (
              <p className="text-center py-6 text-gray-500">No bookings available.</p>
            ) : (
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-left">
                    <th className="px-4 py-2 border">ID</th>
                    <th className="px-4 py-2 border">Patient</th>
                    <th className="px-4 py-2 border">Caretaker</th>
                    <th className="px-4 py-2 border">Hospital</th>
                    <th className="px-4 py-2 border">Date</th>
                    <th className="px-4 py-2 border">Status</th>
                    <th className="px-4 py-2 border">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b._id} className="hover:bg-gray-50">
                      <td className="px-4 py-2 border">{b._id}</td>
                      <td className="px-4 py-2 border">{b.patientName}</td>
                      <td className="px-4 py-2 border">{b.caretakerName}</td>
                      <td className="px-4 py-2 border">{b.hospital}</td>
                      <td className="px-4 py-2 border">
                        {new Date(b.date).toLocaleString()}
                      </td>
                      <td className="px-4 py-2 border">
                        <span
                          className={`px-2 py-1 rounded text-sm ${
                            b.status === "confirmed"
                              ? "bg-green-200 text-green-800"
                              : b.status === "pending"
                              ? "bg-yellow-200 text-yellow-800"
                              : "bg-gray-200 text-gray-800"
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="px-4 py-2 border">
                        <button
                          onClick={() => handleDelete(b._id)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default ManageBooking;
