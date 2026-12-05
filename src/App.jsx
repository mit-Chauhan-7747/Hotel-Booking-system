import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";

import Layout from "./Layout/Layout";
import PrivateRoutes from "./auth/PrivateRoutes";

// Auth Pages
import LoginPage from "./Pages/auth/LoginPage";
import RegisterPage from "./Pages/auth/RegisterPage";

// User Pages
import HomePage from "./Pages/user/HomePage";
import AboutPage from "./Pages/user/AboutPage";
import RoomsPage from "./Pages/user/RoomsPage";
import MyBookings from "./Pages/user/MyBookings";
import ProfilePage from "./Pages/user/ProfilePage";
import ContactPage from "./Pages/user/ContactPage";

// Admin & Manager Pages
import AdminDashboard from "./Pages/admin/AdminDashboard";
import ManagerDashboard from "./Pages/manager/ManagerDashboard";

const router = createBrowserRouter([
  // Public Auth Routes
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },

  // User Routes ("/" is HomePage, redirects to /login if logged out)
  {
    path: "/",
    element: (
      <PrivateRoutes allowedRoles={["user"]}>
        <Layout />
      </PrivateRoutes>
    ),
    children: [
      { index: true, element: <HomePage /> },
      { path: "rooms", element: <RoomsPage /> },
      { path: "my-bookings", element: <MyBookings /> },
      { path: "about", element: <AboutPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "profile", element: <ProfilePage /> },
    ],
  },

  // Admin Routes
  {
    path: "/admin",
    element: (
      <PrivateRoutes allowedRoles={["admin"]}>
        <Layout />
      </PrivateRoutes>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "profile", element: <ProfilePage /> },
    ],
  },

  // Manager Routes
  {
    path: "/manager",
    element: (
      <PrivateRoutes allowedRoles={["manager"]}>
        <Layout />
      </PrivateRoutes>
    ),
    children: [
      { index: true, element: <ManagerDashboard /> },
      { path: "profile", element: <ProfilePage /> },
    ],
  },

  // Unknown URLs go through "/"
  { path: "*", element: <Navigate to="/" replace /> },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;   