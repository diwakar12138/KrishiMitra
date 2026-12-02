
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { getCurrentWeather } = require("../controllers/weatherController");

router.get("/current", protect, getCurrentWeather);

module.exports = router;
