
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const requireAdmin = require("../middleware/adminAuth");

const {
    getDashboardStats,
    getAllFarmers,
    getFarmerDetails,
    getAllAdminCrops,
    createMarketPrice,
    getAllMarketPrices,
    updateMarketPrice,
    deleteMarketPrice
} = require("../controllers/adminController");

// All routes below require admin authentication
router.use(protect, requireAdmin);

router.get("/dashboard", getDashboardStats);
router.get("/farmers", getAllFarmers);
router.get("/farmers/:id", getFarmerDetails);
router.get("/crops", getAllAdminCrops);

router.post("/market-prices", createMarketPrice);
router.get("/market-prices", getAllMarketPrices);
router.put("/market-prices/:id", updateMarketPrice);
router.delete("/market-prices/:id", deleteMarketPrice);

module.exports = router;
