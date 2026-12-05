import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../../Styles/LoginPage.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaWallet } from "react-icons/fa6";
import logo from "../../assets/Reception.jpg";

export default function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.trim().length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    const matchedUser = registeredUsers.find(
      (u) =>
        u.email.toLowerCase() === formData.email.trim().toLowerCase() &&
        u.password === formData.password
    );

    if (!matchedUser) {
      toast.error("Invalid email or password!");
      return;
    }

    localStorage.setItem("user", JSON.stringify(matchedUser));
    toast.success("Login successful!");
    setFormData({ email: "", password: "" });

    setTimeout(() => {
        if (matchedUser.role === "admin") {
          navigate("/admin");
        } else if (matchedUser.role === "manager") {
          navigate("/manager");
        } else {
          navigate("/");
        }
      }, 1200);
  };

  return (
    <>
      <ToastContainer />
      <div className="login-page">
        <div className="login-left">
          <img src={logo} alt="Hotel Reception" />
          <h1>Hotel Management</h1>
          <p>Experience luxury, comfort & exceptional hospitality.</p>
        </div>

        <div className="login-right">
          <div className="login-card">
            <div className="header-row">
              <FaWallet className="login-icon" />
              <h3 className="app-title">Welcome Back</h3>
            </div>

            <h2 className="login-title">Login Now!</h2>

            <form onSubmit={handleSubmit} noValidate>
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <p className="validation">{errors.email}</p>}

              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && (
                <p className="validation">{errors.password}</p>
              )}

              <button type="submit" className="signin-btn">
                SIGN IN
              </button>
            </form>

            <p className="register-link">
              New User?
              <NavLink to="/register"> Create Account</NavLink>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
