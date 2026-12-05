import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaCamera,
  FaTrash,
  FaShieldHalved,
  FaUserTie,
  FaUser,
} from "react-icons/fa6";
import "../../Styles/ProfilePage.css";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_AVATAR_BYTES = 1024 * 1024; // 1 MB

function buildFormState(activeUser) {
  const role = activeUser.role || "user";
  const idSuffix = String(activeUser.id || 1).slice(-3);

  return {
    name: activeUser.name || "",
    email: activeUser.email || "",
    phone: activeUser.phone || "",
    avatar: activeUser.avatar || "",
    password: "",
    // Admin fields
    branch: activeUser.branch || "Main Beach Resort",
    designation: activeUser.designation || "Hotel Administrator",
    // Manager fields
    department: activeUser.department || "Front Desk & Bookings",
    shift: activeUser.shift || "Morning (8 AM – 4 PM)",
    // Staff ID (Admin & Manager)
    employeeId:
      activeUser.employeeId ||
      (role === "admin" ? `ADM-${idSuffix}` : `MGR-${idSuffix}`),
  };
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [user, setUser] = useState(null);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    let activeUser = null;
    try {
      activeUser = JSON.parse(localStorage.getItem("user"));
    } catch {
      localStorage.removeItem("user");
    }

    if (!activeUser || !activeUser.email) {
      navigate("/login");
      return;
    }

    setUser(activeUser);
    setForm(buildFormState(activeUser));
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error("Please select a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > MAX_AVATAR_BYTES) {
      toast.error("Image must be under 1 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatar: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const normalizedEmail = form.email.trim().toLowerCase();

    if (!trimmedName || !normalizedEmail) {
      toast.error("Full name and email are required.");
      return;
    }
    if (form.password && form.password.length < 6) {
      toast.error("New password must be at least 6 characters.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const emailTaken = users.some(
      (u) => u.id !== user.id && u.email.toLowerCase() === normalizedEmail
    );

    if (emailTaken) {
      toast.error("This email is already in use by another account.");
      return;
    }

    const role = user.role || "user";
    const updatedUser = {
      ...user,
      name: trimmedName,
      email: normalizedEmail,
      phone: form.phone.trim(),
      avatar: form.avatar,
      password: form.password ? form.password : user.password,
      ...(role === "admin" && {
        employeeId: form.employeeId.trim(),
        designation: form.designation.trim(),
        branch: form.branch.trim(),
      }),
      ...(role === "manager" && {
        employeeId: form.employeeId.trim(),
        department: form.department,
        shift: form.shift,
      }),
    };

    const updatedUsers = users.map((u) =>
      u.id === user.id ? updatedUser : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("user", JSON.stringify(updatedUser));
    window.dispatchEvent(new Event("userUpdated"));

    setUser(updatedUser);
    setForm(buildFormState(updatedUser));
    setEdit(false);
    toast.success("Profile updated successfully!");
  };

  if (!user) return null;

  const role = user.role || "user";
  const displayAvatar = edit ? form.avatar : user.avatar;
  const firstLetter =
    (edit ? form.name : user.name)?.trim().charAt(0).toUpperCase() || "U";

  return (
    <div className="profile-container">
      <div className="profile-card profile-card-wide">
        <div className="avatar-wrapper">
          <div
            className={`profile-avatar ${
              role === "admin" ? "avatar-admin" : ""
            }`}
          >
            {displayAvatar ? (
              <img
                src={displayAvatar}
                alt={user.name}
                className="profile-avatar-img"
              />
            ) : (
              firstLetter
            )}
          </div>

          {edit && (
            <>
              <button
                type="button"
                className="avatar-edit-btn"
                title="Change Avatar"
                onClick={() => fileInputRef.current?.click()}
              >
                <FaCamera />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleAvatarUpload}
                hidden
              />
            </>
          )}
        </div>

        {edit && form.avatar && (
          <button
            type="button"
            className="avatar-remove-link"
            onClick={() => setForm((prev) => ({ ...prev, avatar: "" }))}
          >
            <FaTrash /> Remove photo
          </button>
        )}

        <div
          className={`role-badge ${
            role === "admin" ? "badge-admin" : "badge-manager"
          }`}
        >
          {role === "admin" && (
            <>
              <FaShieldHalved /> Admin Account
            </>
          )}
          {role === "manager" && (
            <>
              <FaUserTie /> Manager Desk
            </>
          )}
          {role === "user" && (
            <>
              <FaUser /> Guest Account
            </>
          )}
        </div>

        <h2>
          {role === "admin"
            ? "Admin Profile"
            : role === "manager"
            ? "Manager Profile"
            : "My Profile"}
        </h2>

        {!edit ? (
          <div className="profile-details">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone || "Not added"}</p>

            {role === "admin" && (
              <>
                <p><strong>Employee ID:</strong> {form.employeeId}</p>
                <p><strong>Designation:</strong> {form.designation}</p>
                <p><strong>Hotel Branch:</strong> {form.branch}</p>
              </>
            )}

            {role === "manager" && (
              <>
                <p><strong>Employee ID:</strong> {form.employeeId}</p>
                <p><strong>Department:</strong> {form.department}</p>
                <p><strong>Shift Timing:</strong> {form.shift}</p>
              </>
            )}

            <button className="edit-profile-btn" onClick={() => setEdit(true)}>
              Edit Profile
            </button>
          </div>
        ) : (
          <form onSubmit={handleUpdate}>
            <div className="profile-grid">
              <div className="profile-input">
                <label>Full Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-input">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-input">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              {(role === "admin" || role === "manager") && (
                <div className="profile-input">
                  <label>Employee ID</label>
                  <input
                    name="employeeId"
                    value={form.employeeId}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              {role === "admin" && (
                <>
                  <div className="profile-input">
                    <label>Designation</label>
                    <input
                      name="designation"
                      value={form.designation}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="profile-input">
                    <label>Hotel Branch</label>
                    <input
                      name="branch"
                      value={form.branch}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </>
              )}

              {role === "manager" && (
                <>
                  <div className="profile-input">
                    <label>Department</label>
                    <select
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                    >
                      <option value="Front Desk & Bookings">Front Desk & Bookings</option>
                      <option value="Housekeeping">Housekeeping</option>
                      <option value="Guest Relations">Guest Relations</option>
                      <option value="Operations">Operations</option>
                    </select>
                  </div>
                  <div className="profile-input">
                    <label>Shift Timing</label>
                    <select
                      name="shift"
                      value={form.shift}
                      onChange={handleChange}
                    >
                      <option value="Morning (8 AM – 4 PM)">Morning (8 AM – 4 PM)</option>
                      <option value="Evening (4 PM – 12 AM)">Evening (4 PM – 12 AM)</option>
                      <option value="Night (12 AM – 8 AM)">Night (12 AM – 8 AM)</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            <div className="profile-input">
              <label>New Password (Optional)</label>
              <input
                type="password"
                name="password"
                placeholder="Leave blank to keep current password"
                value={form.password}
                onChange={handleChange}
                minLength={6}
              />
            </div>

            <button type="submit" className="edit-profile-btn">
              Save Changes
            </button>
            <button
              type="button"
              className="cancel-profile-btn"
              onClick={() => {
                setForm(buildFormState(user));
                setEdit(false);
              }}
            >
              Cancel
            </button>
          </form>
        )}
      </div>
    </div>
  );
}