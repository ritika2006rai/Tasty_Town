const crypto = require("crypto");
const Razorpay = require("razorpay");

function getCredentials() {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
        const error = new Error("Razorpay credentials are not configured");
        error.code = "RAZORPAY_CONFIG_MISSING";
        throw error;
    }

    return { keyId, keySecret };
}

function getClient() {
    const { keyId, keySecret } = getCredentials();
    return new Razorpay({
        key_id: keyId,
        key_secret: keySecret
    });
}

async function createPaymentOrder(amount, receipt) {
    const amountPaise = Math.round(amount * 100);
    if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) {
        throw new Error("Payment amount must be a positive whole number of paise");
    }

    const { keyId } = getCredentials();
    const razorpayOrder = await getClient().orders.create({
        amount: amountPaise,
        currency: "INR",
        receipt
    });

    return {
        keyId,
        razorpayOrder
    };
}

async function fetchPaymentDetails(paymentId) {
    return getClient().payments.fetch(paymentId);
}

function verifyPaymentSignature(razorpayOrderId, razorpayPaymentId, signature) {
    const { keySecret } = getCredentials();
    if (
        typeof razorpayOrderId !== "string" ||
        typeof razorpayPaymentId !== "string" ||
        typeof signature !== "string" ||
        !/^[a-f0-9]{64}$/i.test(signature)
    ) {
        return false;
    }

    const expectedSignature = crypto
        .createHmac("sha256", keySecret)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest();
    const providedSignature = Buffer.from(signature, "hex");

    return crypto.timingSafeEqual(expectedSignature, providedSignature);
}

module.exports = {
    createPaymentOrder,
    fetchPaymentDetails,
    verifyPaymentSignature
};
