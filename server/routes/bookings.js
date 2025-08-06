const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Booking = require("../models/Booking");
const Service = require("../models/Service");

// @route   POST api/bookings
// @desc    Create a new booking
// @access  Public (can be changed to Private if authentication is required)
router.post("/", async (req, res) => {
  try {
    const {
      userId,
      serviceId,
      providerId,
      bookingDate,
      bookingDay,
      price,
      userName,
    } = req.body;

    // Validate required fields
    if (!serviceId || !providerId || !bookingDate || !price || !userName) {
      return res.status(400).json({
        success: false,
        message: "يرجى توفير جميع البيانات المطلوبة",
      });
    }

    // Verify that the service exists
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "الخدمة غير موجودة",
      });
    }

    // Create new booking
    const booking = new Booking({
      user: userId,
      service: serviceId,
      provider: providerId,
      bookingDate: new Date(bookingDate),
      bookingDay,
      price,
      paymentDetails: {
        userName,
        paymentDate: new Date(),
        paymentStatus: "completed",
      },
      status: "pending",
    });

    await booking.save();

    res.status(201).json({
      success: true,
      message: "تم إنشاء الحجز بنجاح",
      booking,
    });
  } catch (err) {
    console.error(err.message);
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// @route   GET api/bookings
// @desc    Get all bookings for a user
// @access  Private
router.get("/", auth, async (req, res) => {
  try {
    // Find bookings based on user type
    let bookings;

    if (req.user.userType === "provider") {
      // If provider, get bookings where they are the provider
      bookings = await Booking.find({ provider: req.user.id })
        .populate("service", "title type price images")
        .populate("user", "name phone")
        .sort("-createdAt");
    } else {
      // If regular user, get their bookings
      bookings = await Booking.find({ user: req.user.id })
        .populate("service", "title type price images")
        .populate("provider", "name phone")
        .sort("-createdAt");
    }

    res.json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// @route   GET api/bookings/:id
// @desc    Get booking by ID
// @access  Private
router.get("/:id", auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("service", "title type price images")
      .populate("provider", "name phone")
      .populate("user", "name phone");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "الحجز غير موجود",
      });
    }

    // Check if the user is authorized to view this booking
    if (
      booking.user._id.toString() !== req.user.id &&
      booking.provider._id.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "غير مصرح لك بعرض هذا الحجز",
      });
    }

    res.json({
      success: true,
      booking,
    });
  } catch (err) {
    console.error(err.message);
    if (err.kind === "ObjectId") {
      return res.status(404).json({
        success: false,
        message: "الحجز غير موجود",
      });
    }
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// @route   PUT api/bookings/:id
// @desc    Update booking status
// @access  Private
router.put("/:id", auth, async (req, res) => {
  try {
    const { status } = req.body;

    // Validate status
    console.log('status: ', status);
    if (!status || !["confirmed", "cancelled", "completed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "يرجى توفير حالة صالحة",
      });
    }

    let booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "الحجز غير موجود",
      });
    }

    // Check if the user is authorized to update this booking
    if (
      booking.user.toString() !== req.user.id &&
      booking.provider.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "غير مصرح لك بتحديث هذا الحجز",
      });
    }

    // Update booking status
    booking.status = status;
    await booking.save();

    res.json({
      success: true,
      message: "تم تحديث حالة الحجز بنجاح",
      booking,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

module.exports = router;
