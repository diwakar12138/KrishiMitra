
const express = require("express");

const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
    registerUser,
    loginUser,
    getCurrentUser,
    changePassword,
    forgotPassword,
    resetPassword
} = require("../controllers/authController");

const validateRegister = require("../middleware/ValidateRegister");

router.post("/register", validateRegister, registerUser);
router.post("/login", loginUser);

router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

router.get("/me", protect, getCurrentUser);
router.put("/change-password", protect, changePassword);

module.exports = router;
