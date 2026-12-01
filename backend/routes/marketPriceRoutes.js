
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { getAllMarketPrices } = require("../controllers/adminController");

router.get("/", protect, getAllMarketPrices);

module.exports = router;
