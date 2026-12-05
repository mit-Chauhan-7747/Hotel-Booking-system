import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getRooms, createBooking } from "../../services/hotelApi";
import "../../Styles/HotelPages.css";

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedRoom, setSelectedRoom] = useState(null);

  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    getRooms()
      .then(setRooms)
      .catch(() => toast.error("Start json-server (npm run server) to load rooms."))
      .finally(() => setLoading(false));
  }, []);

  const filteredRooms = rooms.filter((r) => {
    const matchType = typeFilter === "All" || r.type === typeFilter;
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const calcNights = () => {
    const diff = (new Date(checkOut) - new Date(checkIn)) / 86400000;
    return diff > 0 ? Math.ceil(diff) : 0;
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    const nights = calcNights();
    if (nights <= 0) {
      toast.error("Check-out date must be after check-in date.");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const newBooking = {
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      roomType: selectedRoom.type,
      userEmail: user.email,
      userName: user.name,
      checkIn,
      checkOut,
      nights,
      guests: Number(guests),
      totalPrice: nights * Number(selectedRoom.price),
      status: "Pending",
      createdAt: new Date().toISOString().split("T")[0],
    };

    try {
      await createBooking(newBooking);
      toast.success(`Booked ${selectedRoom.name} for ₹${newBooking.totalPrice.toLocaleString("en-IN")}!`);
      setSelectedRoom(null);
    } catch {
      toast.error("Could not complete booking.");
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1>Rooms & Suites</h1>
          <p>Choose your stay and book instantly.</p>
        </div>
        <div className="filter-bar">
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="All">All Types</option>
            <option value="Standard">Standard</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Suite">Suite</option>
            <option value="Villa">Villa</option>
          </select>
          <input
            type="search"
            placeholder="Search rooms..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <p className="empty-state">Loading rooms...</p>
      ) : (
        <div className="rooms-grid">
          {filteredRooms.map((room) => (
            <div className="room-card" key={room.id}>
              <img src={room.image} alt={room.name} />
              <div className="room-body">
                <div className="room-top">
                  <span className="badge">{room.type}</span>
                  <span className="price">₹{Number(room.price).toLocaleString("en-IN")} / night</span>
                </div>
                <h3>{room.name}</h3>
                <p className="room-desc">{room.description}</p>
                <div className="room-footer">
                  <span>Max {room.capacity} Guests</span>
                  <button
                    className="btn-primary"
                    disabled={!room.available}
                    onClick={() => {
                      setSelectedRoom(room);
                      setGuests(1);
                    }}
                  >
                    {room.available ? "Book Now" : "Unavailable"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedRoom && (
        <div className="modal-overlay" onClick={() => setSelectedRoom(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2>Book {selectedRoom.name}</h2>
            <p className="modal-sub">₹{Number(selectedRoom.price).toLocaleString("en-IN")} per night</p>
            <form onSubmit={handleConfirmBooking} className="modal-form">
              <label>Check-in Date</label>
              <input type="date" min={today} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required />

              <label>Check-out Date</label>
              <input type="date" min={checkIn} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} required />

              <label>Guests (Max {selectedRoom.capacity})</label>
              <input
                type="number"
                min="1"
                max={selectedRoom.capacity}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                required
              />

              <div className="total-box">
                <span>Total ({calcNights()} night{calcNights() === 1 ? "" : "s"}):</span>
                <strong>₹{(calcNights() * Number(selectedRoom.price)).toLocaleString("en-IN")}</strong>
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn-primary">Confirm Booking</button>
                <button type="button" className="btn-outline" onClick={() => setSelectedRoom(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}