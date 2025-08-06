const express = require("express");
const router = express.Router();
const cloudinary = require("../config/cloudinary");
const auth = require("../middleware/auth");
const Service = require("../models/Service");

// @route   POST api/services
// @desc    Create a new service
// @access  Private (Service providers only)
router.post("/", auth, async (req, res) => {
  try {
    const { title, description, type, location, price, images } = req.body;

    // Check if user is a service provider
    if (req.user.userType !== "provider") {
      return res.status(403).json({
        success: false,
        message: "غير مصرح لك بإضافة خدمات",
      });
    }

    // Upload images files to cloudinary
    const mediaUrls = [];
    if (images && images.length > 0) {
      for (const imageBase64 of images) {
        // تحميل الصور الجديدة فقط (التي تبدأ بـ data:)
        if (typeof imageBase64 === 'string' && imageBase64.startsWith('data:')) {
          const result = await cloudinary.uploader.upload(imageBase64, {
            folder: "wedding-go/services",
          });
          mediaUrls.push(result.secure_url);
        } else {
          // إذا كانت الصورة URL موجود بالفعل، أضفها كما هي
          mediaUrls.push(imageBase64);
        }
      }
    }

    // Create new service
    const service = new Service({
      provider: req.user.id,
      title,
      description,
      type,
      location,
      price,
      images: mediaUrls,
    });

    await service.save();

    res.status(201).json({
      success: true,
      message: "تم إضافة الخدمة بنجاح",
      service,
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

// @route   GET api/services
// @desc    Get all services or filter by type
// @access  Public
router.get("/", async (req, res) => {
  try {
    const { type } = req.query;
    const query = type ? { type } : {};

    const services = await Service.find(query)
      .populate("provider", "name phone profilePic")
      .sort("-createdAt");

    res.json({
      success: true,
      count: services.length,
      services,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// @route   GET api/services/provider
// @desc    Get services by provider
// @access  Private
router.get("/provider", auth, async (req, res) => {
  try {
    const services = await Service.find({ provider: req.user.id }).sort(
      "-createdAt"
    );

    res.json({
      success: true,
      count: services.length,
      services,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// @route   GET api/services/:id
// @desc    Get single service by ID
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).populate(
      "provider",
      "name phone profilePic"
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "الخدمة غير موجودة",
      });
    }

    res.json({
      success: true,
      service,
    });
  } catch (err) {
    console.error(err.message);
    if (err.kind === "ObjectId") {
      return res.status(404).json({
        success: false,
        message: "الخدمة غير موجودة",
      });
    }
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// @route   PUT api/services/:id
// @desc    Update a service
// @access  Private (Service providers only)
router.put("/:id", auth, async (req, res) => {
  try {
    const { title, description, type, location, price, images } = req.body;

    // Check if service exists
    let service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "الخدمة غير موجودة",
      });
    }

    // Check if user is the service provider
    if (service.provider.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "غير مصرح لك بتعديل هذه الخدمة",
      });
    }

    // Upload new images to cloudinary if provided
    const mediaUrls = [];
    if (images && images.length > 0) {
      for (const image of images) {
        // تحميل الصور الجديدة فقط (التي تبدأ بـ data:)
        if (typeof image === 'string' && image.startsWith('data:')) {
          const result = await cloudinary.uploader.upload(image, {
            folder: "wedding-go/services",
          });
          mediaUrls.push(result.secure_url);
        } else {
          // إذا كانت الصورة URL موجود بالفعل، أضفها كما هي
          mediaUrls.push(image);
        }
      }
    }

    // Update service
    const serviceFields = {
      title,
      description,
      type,
      price,
      images: mediaUrls,
    };

    // إضافة الموقع فقط إذا كان نوع الخدمة هو حجز القاعات
    if (type === "hallBooking") {
      serviceFields.location = location;
    }

    service = await Service.findByIdAndUpdate(
      req.params.id,
      { $set: serviceFields },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: "تم تحديث الخدمة بنجاح",
      service,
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

// @route   DELETE api/services/:id
// @desc    Delete a service
// @access  Private (Service providers only)
router.delete("/:id", auth, async (req, res) => {
  try {
    // Check if service exists
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "الخدمة غير موجودة",
      });
    }

    // Check if user is the service provider
    if (service.provider.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "غير مصرح لك بحذف هذه الخدمة",
      });
    }

    // Delete service
    await Service.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "تم حذف الخدمة بنجاح",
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
