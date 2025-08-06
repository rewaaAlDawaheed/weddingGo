const express = require("express");
const router = express.Router();
const cloudinary = require("../config/cloudinary");
const auth = require("../middleware/auth");
const Review = require("../models/Review");
const Service = require("../models/Service");

// @route   POST api/reviews
// @desc    Create a new review
// @access  Private
router.post("/", auth, async (req, res) => {
  try {
    const { serviceId, rating, text, images } = req.body;

    // Check if service exists
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "الخدمة غير موجودة",
      });
    }
    // Check if user has already reviewed this service
    const existingReview = await Review.findOne({
      user: req.user.id,
      service: serviceId,
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: "لقد قمت بتقييم هذه الخدمة مسبقاً",
      });
    }

    // Upload images to cloudinary if provided
    const mediaUrls = [];
    if (images && images.length > 0) {
      for (const imageBase64 of images) {
        const result = await cloudinary.uploader.upload(imageBase64, {
          folder: "wedding-go/reviews",
        });
        mediaUrls.push(result.secure_url);
      }
    }

    // Create new review
    const review = new Review({
      user: req.user.id,
      service: serviceId,
      provider: service.provider, // إضافة معرف مزود الخدمة
      rating,
      text,
      images: mediaUrls,
    });

    await review.save();
    await review.populate("user", "name profilePic");

    res.status(201).json({
      success: true,
      message: "تم إضافة التقييم بنجاح",
      review: review,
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
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "لقد قمت بتقييم هذه الخدمة مسبقاً",
      });
    }
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// @route   GET api/reviews/service/:serviceId
// @desc    Get all reviews for a service
// @access  Public
router.get("/service/:serviceId", async (req, res) => {
  try {
    const reviews = await Review.find({ service: req.params.serviceId })
      .populate("user", "name profilePic")
      .sort("-createdAt");

    res.json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// @route   GET api/reviews/user
// @desc    Get all reviews by current user
// @access  Private
router.get("/user", auth, async (req, res) => {
  try {
    const reviews = await Review.find({ user: req.user.id })
      .populate("service", "title images")
      .sort("-createdAt");

    res.json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// @route   GET api/reviews/provider/:providerId
// @desc    Get all reviews for a provider
// @access  Public
router.get("/provider/:providerId", async (req, res) => {
  try {
    const reviews = await Review.find({ provider: req.params.providerId })
      .populate("user", "name profilePic")
      .populate("service", "title images")
      .sort("-createdAt");

    res.json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// @route   GET api/reviews/provider/me
// @desc    Get all reviews for the current provider's services
// @access  Private
router.get("/provider", auth, async (req, res) => {
  try {
    if (req.user.userType !== "provider") {
      return res.status(403).json({
        success: false,
        message: "هذه الخدمة متاحة فقط لمزودي الخدمات",
      });
    }

    const reviews = await Review.find({ provider: req.user.id })
      .populate("user", "name profilePic")
      .populate("service", "title images")
      .sort("-createdAt");

    res.json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// @route   PUT api/reviews/:id
// @desc    Update a review
// @access  Private
router.put("/:id", auth, async (req, res) => {
  try {
    const { rating, text, images } = req.body;

    // Find review
    let review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "التقييم غير موجود",
      });
    }

    // Check if user owns the review
    if (review.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: "غير مصرح لك بتعديل هذا التقييم",
      });
    }

    // Upload new images if provided
    const mediaUrls = [...review.images]; // Keep existing images
    if (images && images.length > 0) {
      for (const imageBase64 of images) {
        // Only upload if it's a new base64 image (not an existing URL)
        if (imageBase64.startsWith("data:")) {
          const result = await cloudinary.uploader.upload(imageBase64, {
            folder: "wedding-go/reviews",
          });
          mediaUrls.push(result.secure_url);
        }
      }
    }

    // Update review
    review = await Review.findByIdAndUpdate(
      req.params.id,
      { rating, text, images: mediaUrls },
      { new: true, runValidators: true }
    );

    // Recalculate average rating
    await Review.calculateAverageRating(review.service);
    await review.populate("user", "name profilePic");
    res.json({
      success: true,
      message: "تم تحديث التقييم بنجاح",
      review,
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

// @route   DELETE api/reviews/:id
// @desc    Delete a review
// @access  Private
router.delete("/:id", auth, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "التقييم غير موجود",
      });
    }

    // Check if user owns the review
    if (review.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: "غير مصرح لك بحذف هذا التقييم",
      });
    }

    // Store service ID before removing review
    const serviceId = review.service;

    await Review.findByIdAndDelete(req.params.id);

    // Recalculate average rating
    await Review.calculateAverageRating(serviceId);

    res.json({
      success: true,
      message: "تم حذف التقييم بنجاح",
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
