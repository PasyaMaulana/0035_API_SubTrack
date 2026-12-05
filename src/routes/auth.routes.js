const express = require('express');
const validate = require('../middlewares/validate');
const rateLimit = require('../middlewares/rateLimit');
const { authenticate } = require('../middlewares/auth');
const { registerSchema, loginSchema, refreshSchema } = require('../validations/auth.validation');
const authController = require('../controllers/auth.controller');

const router = express.Router();

// Maksimal 10 percobaan per IP setiap 15 menit, dihitung terpisah untuk register dan login
const authLimit = { max: 10, windowMs: 15 * 60 * 1000 };

router.post('/register', rateLimit(authLimit), validate(registerSchema), authController.register);
router.post('/login', rateLimit(authLimit), validate(loginSchema), authController.login);
router.post('/refresh', validate(refreshSchema), authController.refresh);
router.post('/logout', authenticate, authController.logout);
router.get('/me', authenticate, authController.me);

module.exports = router;