export const orderSteps = [
    { status: "placed", label: "Placed" },
    { status: "confirmed", label: "Accepted" },
    { status: "preparing", label: "Preparing" },
    { status: "out_for_delivery", label: "Out for delivery" },
    { status: "delivered", label: "Delivered" }
];

const statusLabels = {
    payment_pending: "Payment pending",
    payment_failed: "Payment failed",
    placed: "Order placed",
    confirmed: "Accepted",
    preparing: "Preparing",
    out_for_delivery: "Out for delivery",
    delivered: "Delivered",
    rejected: "Rejected",
    cancelled: "Cancelled"
};

export function getOrderStatusLabel(status) {
    return statusLabels[status] || status;
}

export function getPaymentLabel(order) {
    if (order.paymentMethod === "cod") {
        return "Cash on delivery";
    }

    if (order.paymentStatus === "paid") {
        return "Razorpay · Paid";
    }
    if (order.paymentStatus === "failed") {
        return "Razorpay · Failed";
    }
    return "Razorpay · Payment pending";
}

export function getPartnerStatusActions(status) {
    const actions = {
        placed: [
            { status: "confirmed", label: "Accept order" },
            { status: "rejected", label: "Reject order", destructive: true }
        ],
        confirmed: [{ status: "preparing", label: "Start preparing" }],
        preparing: [{ status: "out_for_delivery", label: "Out for delivery" }],
        out_for_delivery: [{ status: "delivered", label: "Mark delivered" }]
    };

    return actions[status] || [];
}
