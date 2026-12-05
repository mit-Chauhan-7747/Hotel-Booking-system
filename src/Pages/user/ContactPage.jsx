import React, { useState } from "react";
import { toast } from "react-toastify";
import {
  FaLocationDot,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa6";
import { sendContactMessage } from "../../services/hotelApi";
import "../../Styles/ContactPage.css";

export default function ContactPage() {
  const savedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [formData, setFormData] = useState({
    name: savedUser.name || "",
    email: savedUser.email || "",
    phone: "",
    subject: "Room Inquiry",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (formData.phone && !/^[0-9+\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid phone number";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = "Please enter at least 10 characters";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    try {
      await sendContactMessage({
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        message: formData.message.trim(),
        createdAt: new Date().toISOString().split("T")[0],
      });

      toast.success("Message sent! Our desk team will reach out shortly.");
      setFormData((prev) => ({
        ...prev,
        phone: "",
        subject: "Room Inquiry",
        message: "",
      }));
    } catch {
      toast.error("Could not send message. Make sure json-server is running.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <span className="contact-tag">GET IN TOUCH</span>
        <h1>Contact LuxuryStay</h1>
        <p>
          Have a question about bookings, group stays, or special requests? Send
          us a message anytime.
        </p>
      </div>

      <div className="contact-grid">
        {/* Left Info Cards */}
        <div className="contact-info">
          <div className="info-card">
            <div className="info-icon">
              <FaLocationDot />
            </div>
            <div>
              <h3>Our Location</h3>
              <p>Beach Road, Goa / Gujarat, India</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <FaPhone />
            </div>
            <div>
              <h3>Phone & Reservations</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <FaEnvelope />
            </div>
            <div>
              <h3>Email Support</h3>
              <p>info@luxurystay.com</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <FaClock />
            </div>
            <div>
              <h3>Front Desk Hours</h3>
              <p>Open 24 Hours · 7 Days a Week</p>
            </div>
          </div>
        </div>

        {/* Right Contact Form */}
        <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
          <h2>Send Us a Message</h2>

          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <span className="form-error">{errors.email}</span>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Number (Optional)</label>
              <input
                type="tel"
                name="phone"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && (
                <span className="form-error">{errors.phone}</span>
              )}
            </div>

            <div className="form-group">
              <label>Subject</label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              >
                <option value="Room Inquiry">Room Inquiry</option>
                <option value="Booking Modification">Booking Modification</option>
                <option value="Event / Group Booking">
                  Event / Group Booking
                </option>
                <option value="Feedback">Feedback</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              rows="5"
              placeholder="Write your query or special request here..."
              value={formData.message}
              onChange={handleChange}
            />
            {errors.message && (
              <span className="form-error">{errors.message}</span>
            )}
          </div>

          <button
            type="submit"
            className="contact-submit-btn"
            disabled={submitting}
          >
            <FaPaperPlane />
            <span>{submitting ? "Sending..." : "Send Message"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}