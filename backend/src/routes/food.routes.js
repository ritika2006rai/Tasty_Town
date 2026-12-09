const express = require('express');
const foodController = require('../controllers/food.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const router = express.Router();
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage(),
});

/*Post /api/food [protector]*/

router.post('/', authMiddleware.authFoodPartnerMiddleware,upload.single('photo'), foodController.createFood);

/* GET /api/food/partner/my-foods [food partner] */
router.get(
    '/partner/my-foods',
    authMiddleware.authFoodPartnerMiddleware,
    foodController.getPartnerFoodItems
);

/* GET /api/food/:foodId [public] */
router.get('/:foodId', foodController.getFoodItem);

/* PATCH /api/food/:foodId [food partner] */
router.patch(
    '/:foodId',
    authMiddleware.authFoodPartnerMiddleware,
    upload.single('photo'),
    foodController.updateFoodItem
);

/* DELETE /api/food/:foodId [food partner] */
router.delete(
    '/:foodId',
    authMiddleware.authFoodPartnerMiddleware,
    foodController.deleteFoodItem
);

/* GET /api/food [public] */

router.get('/', foodController.getFoodItems);




module.exports = router;