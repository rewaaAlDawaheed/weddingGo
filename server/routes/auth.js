const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const cloudinary = require("../config/cloudinary");
const auth = require("../middleware/auth");
const User = require("../models/User"); // Adjust path as necessary

// @route   POST api/auth/signup
// @desc    Register a new user
// @access  Public
router.post("/signup", async (req, res) => {
  const { name, phone, password, userType } = req.body;

  try {
    // Check if user already exists
    let user = await User.findOne({ phone });
    if (user)
      return res
        .status(400)
        .json({ success: false, message: "المستخدم موجود بالفعل" });

    // Create new user
    user = new User({ name, phone, password, userType });

    // Password will be hashed by the pre-save hook in User model
    await user.save();

    // Create JWT payload
    const payload = { user: { id: user.id, userType: user.userType } };

    // Sign token
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "24h" },
      (err, token) => {
        if (err) throw err;
        res.status(201).json({
          success: true,
          message: "تم تسجيل المستخدم بنجاح",
          token,
          user: {
            id: user.id,
            name: user.name,
            phone: user.phone,
            userType: user.userType,
            profilePic: user.profilePic,
          },
        });
      }
    );
  } catch (err) {
    console.error(err.message);
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((val) => val.message);
      return res
        .status(400)
        .json({ success: false, message: messages.join(", ") });
    }
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post("/login", async (req, res) => {
  const { phone, password } = req.body;

  try {
    // Check if user exists
    let user = await User.findOne({ phone }).select("+password"); // Explicitly select password
    if (!user)
      return res
        .status(400)
        .json({ success: false, message: "بيانات الدخول غير صحيحة" });

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    if (!isMatch)
      return res
        .status(401)
        .json({ success: false, message: "بيانات الدخول غير صحيحة" });

    // Create JWT payload
    const payload = { user: { id: user.id, userType: user.userType } };

    // Sign token
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "30d" },
      (err, token) => {
        if (err) throw err;
        res.status(200).json({
          success: true,
          message: "تم تسجيل الدخول بنجاح",
          token,
          user: {
            id: user.id,
            name: user.name,
            phone: user.phone,
            userType: user.userType,
            profilePic: user.profilePic,
          },
        });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

// @route   PUT api/auth/update-profile
// @desc    Update user profile
// @access  Private
router.put("/update-profile", auth, async (req, res) => {
  try {
    const { name, profilePic } = req.body;
    const userId = req.user.id;

    // Find user
    let user = await User.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "المستخدم غير موجود" });
    }

    // Update name if provided
    if (name) user.name = name;

    // Handle profile picture upload
    if (profilePic) {
      try {
        // Upload base64 image to cloudinary
        const result = await cloudinary.uploader.upload(profilePic, {
          folder: "wedding-go/profiles",
        });
        user.profilePic = result.secure_url;
      } catch (uploadError) {
        console.error("Cloudinary upload error:", uploadError);
        return res.status(500).json({
          success: false,
          message: "فشل في رفع صورة الملف الشخصي",
        });
      }
    }

    await user.save();

    res.json({
      success: true,
      message: "تم تحديث الملف الشخصي بنجاح",
      user: {
        id: user.id,
        name: user.name,
        phone: user.phone,
        userType: user.userType,
        profilePic: user.profilePic,
      },
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

// @route   PUT api/auth/change-password
// @desc    Change user password
// @access  Private
router.put("/change-password", auth, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const userId = req.user.id;

    // Validation
    if (!oldPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "يرجى إدخال كلمة المرور القديمة والجديدة",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل",
      });
    }

    // Find user with password
    let user = await User.findById(userId).select("+password");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "المستخدم غير موجود" });
    }

    // Check if old password matches
    const isMatch = await user.matchPassword(oldPassword);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "كلمة المرور غير صحيحة",
      });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: "تم تغيير كلمة المرور بنجاح",
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

module.exports = router;
