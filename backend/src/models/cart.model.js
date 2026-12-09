const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema(
    {
        foodItem: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "food",
            required: true
        },
        quantity: {
            type: Number,
            required: true,
            min: 1,
            max: 99
        }
    },
    { _id: false }
);

const cartSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true,
            unique: true
        },
        items: {
            type: [cartItemSchema],
            default: []
        }
    },
    { timestamps: true }
);

module.exports = mongoose.models.Cart || mongoose.model("Cart", cartSchema);
