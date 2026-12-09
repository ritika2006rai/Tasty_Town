const express = require("express");
const cartController = require("../controllers/cart.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();
router.use(authMiddleware.authUserMiddleware);

router.get("/", cartController.getCart);
router.post("/items", cartController.addItem);
router.patch("/items/:foodId", cartController.updateItemQuantity);
router.delete("/items/:foodId", cartController.removeItem);
router.delete("/", cartController.clearCart);

module.exports = router;
