
const mongoose = require("mongoose");

const foodItemSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        photo: {
            type: String,
            required: true
        },

        description: {
            type: String,
            trim: true
        },

        price: {
            type: Number,
            min: 0.01
        },

        category: {
            type: String,
            trim: true
        },

        foodPartner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "FoodPartner",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const foodModel = mongoose.model("food", foodItemSchema);

module.exports = foodModel;
