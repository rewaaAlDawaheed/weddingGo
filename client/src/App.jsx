import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import Header from "./components/Header";
import Blogs from "./pages/Blog";
import Footer from "./components/Footer";
import Services from "./pages/Services";
import SingleService from "./pages/SingleService";
import Layout from "./dashboard/Layout";
import Dashboard from "./dashboard/components/home";
import Orders from "./dashboard/components/orders/Orders";
import UserOrders from "./dashboard/components/orders/UserOrders";
import Settings from "./dashboard/components/settings/Settings";
import Reviews from "./dashboard/components/reviews/Reviews";
import UserReviews from "./dashboard/components/reviews/UserReviews";
import MyServices from "./dashboard/components/services/MyServices";
import ScrollToTop from "./ScrollToTop";
import Portfolio from "./pages/Portfolio";
import AboutUs from "./pages/AboutUs";
import OurServices from "./pages/OurServices";
import Packages from "./pages/Packages";
import Contact from "./pages/Contact";
import CartPage from "./pages/Cart";
import Spinner from "./components/Spinner";

axios.defaults.baseURL = "http://localhost:3000";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsAuthenticated(true);
    setIsLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    window.location.reload();
  };

  const FormRoute = ({ children }) => {
    if (isLoading)
      return (
        <div className="flex justify-center items-center h-screen">
          <Spinner />
        </div>
      );
    if (isAuthenticated) return <Navigate replace to="/dashboard" />;
    return children;
  };

  const ProtectedRoute = ({ children }) => {
    if (isLoading)
      return (
        <div className="flex justify-center items-center h-screen">
          <Spinner />
        </div>
      );
    if (!isAuthenticated) return <Navigate replace to="/login" />;
    return <Layout>{children}</Layout>;
  };
  const PublicRoute = ({ children }) => {
    return (
      <main>
        {/* Header */}
        <Header handleLogout={handleLogout} />
        {children}
        {/* Footer */}
        <Footer />
      </main>
    );
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route
          path="/login"
          element={
            <FormRoute>
              <Login />
            </FormRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <FormRoute>
              <SignUp />
            </FormRoute>
          }
        />
        <Route
          path="/"
          element={
            <PublicRoute>
              <Home />
            </PublicRoute>
          }
        />
        <Route
          path="/portfolio"
          element={
            <PublicRoute>
              <Portfolio />
            </PublicRoute>
          }
        />
        <Route
          path="/about"
          element={
            <PublicRoute>
              <AboutUs />
            </PublicRoute>
          }
        />
        <Route
          path="/blog"
          element={
            <PublicRoute>
              <Blogs />
            </PublicRoute>
          }
        />
        <Route
          path="/packages"
          element={
            <PublicRoute>
              <Packages />
            </PublicRoute>
          }
        />
        <Route
          path="/contact"
          element={
            <PublicRoute>
              <Contact />
            </PublicRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <PublicRoute>
              <CartPage />
            </PublicRoute>
          }
        />
        <Route
          path="/services"
          element={
            <PublicRoute>
              <OurServices />
            </PublicRoute>
          }
        />
        <Route
          path="/services/:servicesId"
          element={
            <PublicRoute>
              <Services />
            </PublicRoute>
          }
        />
        <Route
          path="/service/:serviceId"
          element={
            <PublicRoute>
              <SingleService />
            </PublicRoute>
          }
        />
        <Route
          path="/article/:articleId"
          element={
            <PublicRoute>
              <Home />
            </PublicRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/user-orders"
          element={
            <ProtectedRoute>
              <UserOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/reviews"
          element={
            <ProtectedRoute>
              <Reviews />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/user-reviews"
          element={
            <ProtectedRoute>
              <UserReviews />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/services"
          element={
            <ProtectedRoute>
              <MyServices />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
