const express = require("express");
const router = express.Router();
const User = require("../models/User");

// POST http://localhost:8081/users
router.post("/", async (req, res) => {
  try {
    const created = await User.create(req.body);
    return res.status(201).json({
      message: "User created successfully",
      user: created
    });
  } catch (err) {
    // Mongoose validation errors
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map(e => ({
        field: e.path,
        message: e.message
      }));
      return res.status(400).json({
        error: "ValidationError",
        errors
      });
    }

    // Duplicate unique email (MongoDB duplicate key)
    if (err.code === 11000) {
      return res.status(409).json({
        error: "DuplicateKeyError",
        message: "email must be unique",
        field: "email",
        value: req.body?.email
      });
    }

    return res.status(500).json({
      error: "ServerError",
      message: err.message
    });
  }
});

module.exports = router;
