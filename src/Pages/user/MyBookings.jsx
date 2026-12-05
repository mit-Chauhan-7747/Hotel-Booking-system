import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getBookings, updateBooking } from "../../services/hotelApi";
import "../../Styles/HotelPages.css";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const loadBookings = async () => {
    try {
      const all = await getBookings();
      setBookings(all.filter((b) => b.userEmail === user.email));
    } catch {
      toast.error("Unable to fetch bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (id) => {
    try {
      await updateBooking(id, { status: "Cancelled" });
      toast.info("Booking cancelled.");
      loadBookings();
    } catch {
      toast.error("Failed to cancel booking.");
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1>My Bookings</h1>
          <p>Track your upcoming and past hotel stays.</p>
        </div>
      </div>

      {loading ? (
        <p className="empty-state">Loading your bookings...</p>
      ) : bookings.length === 0 ? (
        <p className="empty-state">You have no bookings yet. Visit the Rooms page to book your stay!</p>
      ) : (
        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Room</th>
                <th>Check-In</th>
                <th>Check-Out</th>
                <th>Guests</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td><strong>{b.roomName}</strong></td>
                  <td>{b.checkIn}</td>
                  <td>{b.checkOut}</td>
                  <td>{b.guests}</td>
                  <td>₹{Number(b.totalPrice).toLocaleString("en-IN")}</td>
                  <td>
                    <span className={`status-pill status-${b.status.toLowerCase()}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>
                    {b.status === "Pending" || b.status === "Confirmed" ? (
                      <button className="btn-danger" onClick={() => handleCancel(b.id)}>
                        Cancel
                      </button>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}