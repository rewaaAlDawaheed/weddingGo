require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Create an Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.static("public"));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Auth routes
const authRoutes = require("./routes/auth"); // Assuming your routes file is in 'routes/auth.js'
app.use("/api/auth", authRoutes);

// services routes
const servicesRoutes = require("./routes/services");
app.use("/api/services", servicesRoutes);

// Booking routes
const bookingRoutes = require("./routes/bookings");
app.use("/api/bookings", bookingRoutes);

// Reviews routes
const reviewsRoutes = require("./routes/reviews");
app.use("/api/reviews", reviewsRoutes);

// Contact routes
const contactRoutes = require("./routes/contact");
app.use("/api/contact", contactRoutes);

// Basic route
app.get("/api/test", (req, res) => {
  // Renamed to avoid conflict if /api is used by auth
  return res.status(200).json({ success: true, message: "Welcome to the API" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Something went wrong!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
