import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getBookings, updateBooking } from "../../services/hotelApi";
import "../../Styles/HotelPages.css";

export default function ManagerDashboard() {
  const [bookings, setBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

  const loadBookings = async () => {
    try {
      setBookings(await getBookings());
    } catch {
      toast.error("Unable to load bookings.");
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const changeStatus = async (id, status) => {
    try {
      await updateBooking(id, { status });
      toast.success(`Booking marked as ${status}`);
      loadBookings();
    } catch {
      toast.error("Failed to update status.");
    }
  };

  const visible =
    statusFilter === "All"
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1>Manager Front Desk</h1>
          <p>Approve reservations and manage daily check-ins & check-outs.</p>
        </div>
        <div className="filter-bar">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Checked-In">Checked-In</option>
            <option value="Checked-Out">Checked-Out</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><span>Pending</span><strong>{bookings.filter((b) => b.status === "Pending").length}</strong></div>
        <div className="stat-card"><span>Confirmed</span><strong>{bookings.filter((b) => b.status === "Confirmed").length}</strong></div>
        <div className="stat-card"><span>Checked-In</span><strong>{bookings.filter((b) => b.status === "Checked-In").length}</strong></div>
        <div className="stat-card"><span>Checked-Out</span><strong>{bookings.filter((b) => b.status === "Checked-Out").length}</strong></div>
      </div>

      <div className="table-card">
        {visible.length === 0 ? (
          <p className="empty-state">No bookings found for this filter.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Guest</th>
                <th>Room</th>
                <th>Dates</th>
                <th>Total</th>
                <th>Status</th>
                <th>Desk Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((b) => (
                <tr key={b.id}>
                  <td>
                    <strong>{b.userName}</strong>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{b.userEmail}</div>
                  </td>
                  <td>{b.roomName}</td>
                  <td>{b.checkIn} → {b.checkOut}</td>
                  <td>₹{Number(b.totalPrice).toLocaleString("en-IN")}</td>
                  <td>
                    <span className={`status-pill status-${b.status.toLowerCase()}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="action-row">
                    {b.status === "Pending" && (
                      <button className="btn-primary" onClick={() => changeStatus(b.id, "Confirmed")}>
                        Confirm
                      </button>
                    )}
                    {b.status === "Confirmed" && (
                      <button className="btn-primary" onClick={() => changeStatus(b.id, "Checked-In")}>
                        Check-In
                      </button>
                    )}
                    {b.status === "Checked-In" && (
                      <button className="btn-outline" onClick={() => changeStatus(b.id, "Checked-Out")}>
                        Check-Out
                      </button>
                    )}
                    {(b.status === "Pending" || b.status === "Confirmed") && (
                      <button className="btn-danger" onClick={() => changeStatus(b.id, "Cancelled")}>
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}