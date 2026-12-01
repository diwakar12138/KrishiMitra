
const User = require("../models/User");
const Crop = require("../models/Crop");
const MarketPrice = require("../models/MarketPrice");
const mongoose = require("mongoose");

// Dashboard Statistics
const getDashboardStats = async (req, res) => {
    try {
        const [
            totalFarmers,
            totalCrops,
            growingCrops,
            harvestedCrops,
            states
        ] = await Promise.all([
            User.countDocuments({ role: "farmer" }),
            Crop.countDocuments(),
            Crop.countDocuments({ status: "Growing" }),
            Crop.countDocuments({ status: "Harvested" }),
            User.distinct("state", {
                role: "farmer",
                state: { $nin: ["", null] }
            })
        ]);

        return res.status(200).json({
            success: true,
            data: {
                totalFarmers,
                totalCrops,
                growingCrops,
                harvestedCrops,
                totalStates: states.length
            }
        });

    } catch (error) {
        console.error("Admin Dashboard Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};


// Get All Farmers
const getAllFarmers = async (req, res) => {
    try {
        const {
            search = "",
            state = "",
            district = "",
            page = 1,
            limit = 10
        } = req.query;

        const currentPage = Math.max(1, Number(page) || 1);
        const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));

        const filter = { role: "farmer" };

        if (search.trim()) {
            const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            filter.$or = [
                { fullName: { $regex: escapedSearch, $options: "i" } },
                { email: { $regex: escapedSearch, $options: "i" } },
                { phone: { $regex: escapedSearch, $options: "i" } }
            ];
        }

        if (state) {
            filter.state = state;
        }

        if (district) {
            filter.district = district;
        }

        const totalFarmers = await User.countDocuments(filter);

        const farmers = await User.find(filter)
            .select("-password")
            .sort({ createdAt: -1 })
            .skip((currentPage - 1) * pageSize)
            .limit(pageSize)
            .lean();

        const farmerIds = farmers.map(farmer => farmer._id);

        const cropCounts = await Crop.aggregate([
            {
                $match: {
                    farmer: { $in: farmerIds }
                }
            },
            {
                $group: {
                    _id: "$farmer",
                    totalCrops: { $sum: 1 }
                }
            }
        ]);

        const cropCountMap = new Map(
            cropCounts.map(item => [
                item._id.toString(),
                item.totalCrops
            ])
        );

        const result = farmers.map(farmer => ({
            ...farmer,
            totalCrops: cropCountMap.get(farmer._id.toString()) || 0
        }));

        return res.status(200).json({
            success: true,
            totalFarmers,
            currentPage,
            totalPages: Math.ceil(totalFarmers / pageSize),
            data: result
        });

    } catch (error) {
        console.error("Get Farmers Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};


// Get Individual Farmer Details With Crops
const getFarmerDetails = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid farmer ID."
            });
        }

        const farmer = await User.findOne({
            _id: id,
            role: "farmer"
        }).select("-password").lean();

        if (!farmer) {
            return res.status(404).json({
                success: false,
                message: "Farmer not found."
            });
        }

        const crops = await Crop.find({
            farmer: farmer._id
        }).sort({ createdAt: -1 }).lean();

        return res.status(200).json({
            success: true,
            data: {
                ...farmer,
                crops,
                totalCrops: crops.length
            }
        });

    } catch (error) {
        console.error("Farmer Details Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};


// Get All Crops From All Farmers
const getAllAdminCrops = async (req, res) => {
    try {
        const {
            search = "",
            season = "",
            status = ""
        } = req.query;

        const filter = {};

        if (search.trim()) {
            const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            filter.cropName = {
                $regex: escapedSearch,
                $options: "i"
            };
        }

        if (season) filter.season = season;
        if (status) filter.status = status;

        const crops = await Crop.find(filter)
            .populate("farmer", "fullName email phone state district")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: crops.length,
            data: crops
        });

    } catch (error) {
        console.error("Get All Crops Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};






// Create Market Price
const createMarketPrice = async (req, res) => {
    try {
        const { cropName, category, price, unit, mandiName } = req.body;

        if (
            !cropName?.trim() ||
            !category?.trim() ||
            price === undefined ||
            price === "" ||
            !unit
        ) {
            return res.status(400).json({
                success: false,
                message: "Crop name, category, price and unit are required."
            });
        }

        const validUnits = ["KG", "Quintal", "Ton"];

        if (!validUnits.includes(unit)) {
            return res.status(400).json({
                success: false,
                message: "Invalid price unit."
            });
        }

        const numericPrice = Number(price);

        if (!Number.isFinite(numericPrice) || numericPrice < 0) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid price."
            });
        }

        const marketPrice = await MarketPrice.create({
            cropName: cropName.trim(),
            category: category.trim(),
            price: numericPrice,
            unit,
            mandiName: mandiName?.trim() || "",
            updatedBy: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Market price added successfully.",
            data: marketPrice
        });

    } catch (error) {
        console.error("Create Market Price Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};


// Get All Market Prices
const getAllMarketPrices = async (req, res) => {
    try {
        const marketPrices = await MarketPrice.find()
            .populate("updatedBy", "fullName")
            .sort({ updatedAt: -1 })
            .lean();

        return res.status(200).json({
            success: true,
            count: marketPrices.length,
            data: marketPrices
        });

    } catch (error) {
        console.error("Get Market Prices Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};


// Update Market Price
const updateMarketPrice = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid market price ID."
            });
        }

        const { cropName, category, price, unit, mandiName } = req.body;

        if (
            !cropName?.trim() ||
            !category?.trim() ||
            price === undefined ||
            price === "" ||
            !unit
        ) {
            return res.status(400).json({
                success: false,
                message: "Crop name, category, price and unit are required."
            });
        }

        const validUnits = ["KG", "Quintal", "Ton"];

        if (!validUnits.includes(unit)) {
            return res.status(400).json({
                success: false,
                message: "Invalid price unit."
            });
        }

        const numericPrice = Number(price);

        if (!Number.isFinite(numericPrice) || numericPrice < 0) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid price."
            });
        }

        const marketPrice = await MarketPrice.findByIdAndUpdate(
            id,
            {
                cropName: cropName.trim(),
                category: category.trim(),
                price: numericPrice,
                unit,
                mandiName: mandiName?.trim() || "",
                updatedBy: req.user._id
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!marketPrice) {
            return res.status(404).json({
                success: false,
                message: "Market price not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Market price updated successfully.",
            data: marketPrice
        });

    } catch (error) {
        console.error("Update Market Price Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};


// Delete Market Price
const deleteMarketPrice = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid market price ID."
            });
        }

        const marketPrice = await MarketPrice.findByIdAndDelete(id);

        if (!marketPrice) {
            return res.status(404).json({
                success: false,
                message: "Market price not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Market price deleted successfully."
        });

    } catch (error) {
        console.error("Delete Market Price Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};







module.exports = {
    getDashboardStats,
    getAllFarmers,
    getFarmerDetails,
    getAllAdminCrops,
    createMarketPrice,
    getAllMarketPrices,
    updateMarketPrice,
    deleteMarketPrice
};
