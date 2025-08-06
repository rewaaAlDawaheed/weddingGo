const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// @route   POST api/contact
// @desc    Handle contact form submission
// @access  Public
router.post("/", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  try {
    const newContact = new Contact({
      name,
      email,
      phone,
      subject,
      message,
    });

    await newContact.save();

    res.json({
      success: true,
      message: "Your message has been received. Thank you!",
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

module.exports = router;
