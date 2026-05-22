const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");


// Register
router.post("/register", registerUser);


// Login
router.post("/login", loginUser);


// Home Route
router.get("/home", protect, (req, res) => {
  res.json({
    message: "Welcome Home",
  });
});


// Admin Route
router.get("/admin", protect, adminOnly, (req, res) => {
  res.json({
    message: "Welcome Admin",
  });
});


module.exports = router;