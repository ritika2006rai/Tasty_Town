const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
    {
        foodItem: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "food",
            required: true
        },
        name: {
            type: String,
            required: true
        },
        photo: {
            type: String,
            default: ""
        },
        category: {
            type: String,
            default: ""
        },
        unitPrice: {
            type: Number,
            required: true,
            min: 0.01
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

const orderSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true,
            index: true
        },
        restaurant: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "FoodPartner",
            required: true
        },
        restaurantName: {
            type: String,
            required: true
        },
        items: {
            type: [orderItemSchema],
            required: true,
            validate: (items) => items.length > 0
        },
        deliveryAddress: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500
        },
        subtotal: {
            type: Number,
            required: true,
            min: 0
        },
        grandTotal: {
            type: Number,
            required: true,
            min: 0
        },
        paymentMethod: {
            type: String,
            enum: ["cod", "razorpay"],
            required: true,
            default: "cod"
        },
        paymentStatus: {
            type: String,
            enum: ["pending", "paid", "failed"],
            required: true,
            default: "pending"
        },
        razorpayOrderId: {
            type: String
        },
        razorpayPaymentId: {
            type: String
        },
        status: {
            type: String,
            enum: ["payment_pending", "payment_failed", "placed", "confirmed", "preparing", "out_for_delivery", "delivered", "rejected", "cancelled"],
            default: "placed"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.models.Order || mongoose.model("Order", orderSchema);
