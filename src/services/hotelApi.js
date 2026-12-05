import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3001",
  headers: { "Content-Type": "application/json" },
});

// --- ROOMS CRUD ---
export const getRooms = async () => (await api.get("/rooms")).data;
export const addRoom = async (room) => (await api.post("/rooms", room)).data;
export const updateRoom = async (id, room) =>
  (await api.put(`/rooms/${encodeURIComponent(id)}`, room)).data;
export const deleteRoom = async (id) =>
  (await api.delete(`/rooms/${encodeURIComponent(id)}`)).data;

// --- BOOKINGS CRUD ---
export const getBookings = async () => (await api.get("/bookings")).data;
export const createBooking = async (booking) =>
  (await api.post("/bookings", booking)).data;
export const updateBooking = async (id, patch) =>
  (await api.patch(`/bookings/${encodeURIComponent(id)}`, patch)).data;
export const deleteBooking = async (id) =>
  (await api.delete(`/bookings/${encodeURIComponent(id)}`)).data;

// --- CONTACT MESSAGES ---
export const sendContactMessage = async (message) =>
  (await api.post("/messages", message)).data;