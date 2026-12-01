
const mongoose = require("mongoose");

const marketPriceSchema = new mongoose.Schema(
    {
        cropName: {
            type: String,
            required: true,
            trim: true,
        },

        category: {
            type: String,
            required: true,
            trim: true,
        },

        price: {
            type: Number,
            required: true,
            min: 0,
        },

        unit: {
            type: String,
            enum: ["KG", "Quintal", "Ton"],
            required: true,
        },

        mandiName: {
            type: String,
            default: "",
            trim: true,
        },

        updatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("MarketPrice", marketPriceSchema);
