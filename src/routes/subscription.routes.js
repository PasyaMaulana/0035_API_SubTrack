const express = require('express');
const validate = require('../middlewares/validate');
const validateId = require('../middlewares/validateId');
const { authenticate } = require('../middlewares/auth');
const { createSubscriptionSchema, updateSubscriptionSchema } = require('../validations/subscription.validation');
const subscriptionController = require('../controllers/subscription.controller');
const paymentRoutes = require('./payment.routes');

const router = express.Router();

router.use(authenticate); // setiap user hanya mengelola langganannya sendiri

router.get('/', subscriptionController.list);
router.get('/:id', validateId, subscriptionController.detail);
router.post('/', validate(createSubscriptionSchema), subscriptionController.create);
router.put('/:id', validateId, validate(updateSubscriptionSchema), subscriptionController.update);
router.delete('/:id', validateId, subscriptionController.remove);

// Catatan pembayaran berada di bawah langganan: /subscriptions/:subscriptionId/payments
router.use('/:subscriptionId/payments', validateId, paymentRoutes);

module.exports = router;