const express = require('express');
const validate = require('../middlewares/validate');
const validateId = require('../middlewares/validateId');
const { createPaymentSchema, updatePaymentSchema } = require('../validations/payment.validation');
const paymentController = require('../controllers/payment.controller');

// mergeParams supaya :subscriptionId dari route induk bisa dibaca di sini
const router = express.Router({ mergeParams: true });

router.get('/', paymentController.list);
router.get('/:id', validateId, paymentController.detail);
router.post('/', validate(createPaymentSchema), paymentController.create);
router.put('/:id', validateId, validate(updatePaymentSchema), paymentController.update);
router.delete('/:id', validateId, paymentController.remove);

module.exports = router;