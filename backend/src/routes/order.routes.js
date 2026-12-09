const express = require("express");
const orderController = require("../controllers/order.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/", authMiddleware.authUserMiddleware, orderController.createOrder);
router.post(
    "/:orderId/payment/verify",
    authMiddleware.authUserMiddleware,
    orderController.verifyRazorpayPayment
);
router.post(
    "/:orderId/payment/failure",
    authMiddleware.authUserMiddleware,
    orderController.markRazorpayPaymentFailed
);

router.get(
    "/my-orders",
    authMiddleware.authUserMiddleware,
    orderController.getCustomerOrders
);
router.get(
    "/my-orders/:orderId",
    authMiddleware.authUserMiddleware,
    orderController.getCustomerOrder
);

router.get(
    "/partner/orders",
    authMiddleware.authFoodPartnerMiddleware,
    orderController.getPartnerOrders
);
router.get(
    "/partner/orders/:orderId",
    authMiddleware.authFoodPartnerMiddleware,
    orderController.getPartnerOrder
);
router.patch(
    "/partner/orders/:orderId/status",
    authMiddleware.authFoodPartnerMiddleware,
    orderController.updatePartnerOrderStatus
);

module.exports = router;
