import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  getRooms,
  addRoom,
  updateRoom,
  deleteRoom,
  getBookings,
} from "../../services/hotelApi";
import "../../Styles/HotelPages.css";

const emptyForm = {
  name: "",
  type: "Deluxe",
  price: "",
  capacity: 2,
  available: true,
  image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
  description: "",
};

export default function AdminDashboard() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const loadData = async () => {
    try {
      const [roomData, bookingData] = await Promise.all([getRooms(), getBookings()]);
      setRooms(roomData);
      setBookings(bookingData);
    } catch {
      toast.error("Start json-server (npm run server) to load dashboard data.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const totalRevenue = bookings
    .filter((b) => b.status !== "Cancelled")
    .reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), capacity: Number(form.capacity) };
    try {
      if (editingId) {
        await updateRoom(editingId, payload);
        toast.success("Room updated!");
      } else {
        await addRoom(payload);
        toast.success("Room added!");
      }
      setForm(emptyForm);
      setEditingId(null);
      loadData();
    } catch {
      toast.error("Could not save room.");
    }
  };

  const handleEdit = (room) => {
    setForm(room);
    setEditingId(room.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this room?")) return;
    try {
      await deleteRoom(id);
      toast.success("Room deleted.");
      loadData();
    } catch {
      toast.error("Could not delete room.");
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Monitor revenue and manage hotel room inventory.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><span>Total Rooms</span><strong>{rooms.length}</strong></div>
        <div className="stat-card"><span>Available Rooms</span><strong>{rooms.filter((r) => r.available).length}</strong></div>
        <div className="stat-card"><span>Total Bookings</span><strong>{bookings.length}</strong></div>
        <div className="stat-card"><span>Total Revenue</span><strong>₹{totalRevenue.toLocaleString("en-IN")}</strong></div>
      </div>

      <div className="admin-layout">
        <form className="form-card" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Room" : "Add New Room"}</h2>

          <label>Room Name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />

          <label>Room Type</label>
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="Standard">Standard</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Suite">Suite</option>
            <option value="Villa">Villa</option>
          </select>

          <label>Price per Night (₹)</label>
          <input type="number" min="500" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />

          <label>Guest Capacity</label>
          <input type="number" min="1" max="10" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} required />

          <label>Image URL</label>
          <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} required />

          <label>Description</label>
          <textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.available}
              onChange={(e) => setForm({ ...form, available: e.target.checked })}
            />
            Room is available for booking
          </label>

          <div className="modal-actions">
            <button type="submit" className="btn-primary">
              {editingId ? "Update Room" : "Add Room"}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setForm(emptyForm);
                  setEditingId(null);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="table-card">
          <h2 style={{ marginBottom: "16px" }}>Room Inventory</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Room</th>
                <th>Type</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((r) => (
                <tr key={r.id}>
                  <td><strong>{r.name}</strong></td>
                  <td>{r.type}</td>
                  <td>₹{Number(r.price).toLocaleString("en-IN")}</td>
                  <td>
                    <span className={`status-pill ${r.available ? "status-confirmed" : "status-cancelled"}`}>
                      {r.available ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td className="action-row">
                    <button className="btn-outline" onClick={() => handleEdit(r)}>Edit</button>
                    <button className="btn-danger" onClick={() => handleDelete(r.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}